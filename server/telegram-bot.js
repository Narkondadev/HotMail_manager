const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const API_BASE = process.env.API_BASE_URL || 'https://hotmail-manager-ppna.onrender.com';

if (!BOT_TOKEN) {
    console.error('❌ TELEGRAM_BOT_TOKEN is missing in .env file!');
    process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// ─── In-memory session store ─────────────────────────────────────────────────
const sessions = {};

function getSession(chatId) {
    if (!sessions[chatId]) sessions[chatId] = {};
    return sessions[chatId];
}
function clearSession(chatId) {
    sessions[chatId] = {};
}

// ─── Clickable Keyboards ─────────────────────────────────────────────────────
// Logged Out Keyboard (shows on bottom of screen)
const loggedOutKeyboard = Markup.keyboard([
    ['Login', 'Help']
]).resize();

// Logged In Keyboard (shows on bottom of screen)
const loggedInKeyboard = Markup.keyboard([
    ['Refresh', 'Logout']
]).resize();

// ─── /start ──────────────────────────────────────────────────────────────────
bot.start(async (ctx) => {
    clearSession(ctx.chat.id);
    await ctx.reply(
        '<b>Welcome to Hotmail Share Bot</b>\n\n' +
        'Get your latest email OTP codes in seconds.\n\n' +
        'Tap the button below to get started:',
        {
            parse_mode: 'HTML',
            ...loggedOutKeyboard,
            ...Markup.inlineKeyboard([
                [Markup.button.callback('Login', 'action_login')]
            ])
        }
    );
});

// ─── /help ───────────────────────────────────────────────────────────────────
bot.help(async (ctx) => {
    await ctx.reply(
        'Tap <b>Login</b>, enter your Security OTP, Hotmail, and Share OTP to get your code.\n\n' +
        'Tap <b>Refresh</b> anytime to check for new codes.',
        { parse_mode: 'HTML' }
    );
});

// ─── Start Login Flow ────────────────────────────────────────────────────────
async function startLoginFlow(ctx) {
    clearSession(ctx.chat.id);
    const session = getSession(ctx.chat.id);
    session.step = 'waiting_security_otp';

    await ctx.reply(
        'Please enter your <b>Security OTP</b>:',
        { parse_mode: 'HTML', ...loggedOutKeyboard }
    );
}

// Command & button triggers for login
bot.command('login', startLoginFlow);
bot.action('action_login', async (ctx) => {
    await ctx.answerCbQuery().catch(() => {});
    await startLoginFlow(ctx);
});
bot.hears(['Login', 'login', '🔐 Login with OTP'], startLoginFlow);

// ─── Logout Triggers ─────────────────────────────────────────────────────────
async function handleLogout(ctx) {
    clearSession(ctx.chat.id);
    await ctx.reply(
        '<b>Logged out successfully.</b>\n\nTap <b>Login</b> to log back in.',
        {
            parse_mode: 'HTML',
            ...loggedOutKeyboard,
            ...Markup.inlineKeyboard([
                [Markup.button.callback('Login', 'action_login')]
            ])
        }
    );
}

bot.command(['logout', 'exit'], handleLogout);
bot.action('action_logout', async (ctx) => {
    await ctx.answerCbQuery('Logged out').catch(() => {});
    await handleLogout(ctx);
});
bot.hears(['Logout', 'logout', 'Exit', 'exit', '🚪 Logout'], handleLogout);

// ─── Fetch Latest Code Triggers ──────────────────────────────────────────────
bot.command(['emails', 'code', 'latest', 'refresh'], async (ctx) => {
    await fetchAndSendLatestEmail(ctx);
});
bot.action('action_refresh', async (ctx) => {
    await ctx.answerCbQuery('Refreshing...').catch(() => {});
    await fetchAndSendLatestEmail(ctx);
});
bot.hears(['Refresh', 'refresh', '🔄 Get Latest Code', 'Get Latest Code', 'code', 'emails'], async (ctx) => {
    await fetchAndSendLatestEmail(ctx);
});

// ─── Text Message Router (Multi-step verification) ───────────────────────────
bot.on('text', async (ctx) => {
    const session = getSession(ctx.chat.id);
    const text = ctx.message.text.trim();

    if (text.startsWith('/')) return;

    // ── STEP 1: Verify Security OTP ──────────────────────────────────────────
    if (session.step === 'waiting_security_otp') {
        await ctx.reply('Verifying Security OTP...');
        try {
            const res = await fetch(`${API_BASE}/api/customers/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ otp: text })
            });
            const data = await res.json();

            if (!res.ok || !data.success) {
                return ctx.reply(
                    '<b>Invalid Security OTP</b>\n\n' +
                    (data.error || 'Please check your OTP and try again.') +
                    '\n\nEnter your <b>Security OTP</b> again:',
                    { parse_mode: 'HTML' }
                );
            }

            // Security verified - NEVER reveal or list assigned hotmails
            session.securityOtp = text;
            session.customerInfo = data.customer;
            session.step = 'waiting_hotmail';

            await ctx.reply(
                'Please enter your <b>Hotmail email address</b>:',
                { parse_mode: 'HTML' }
            );
        } catch (err) {
            console.error('Security verify error:', err.message);
            await ctx.reply('Server error. Please tap Login to try again.');
        }
        return;
    }

    // ── STEP 2: Manually Typed Hotmail ───────────────────────────────────────
    if (session.step === 'waiting_hotmail') {
        if (!text.includes('@') || !text.includes('.')) {
            return ctx.reply('That does not look like a valid email.\n\nPlease type your Hotmail address:');
        }
        session.hotmailEmail = text.toLowerCase();
        session.step = 'waiting_share_otp';
        await ctx.reply(
            'Please enter your <b>Share OTP</b>:',
            { parse_mode: 'HTML' }
        );
        return;
    }

    // ── STEP 3: Share OTP -> Unlock & Show Latest Code ───────────────────────
    if (session.step === 'waiting_share_otp') {
        session.shareOtp = text;
        session.step = null;

        await ctx.reply('Unlocking inbox and fetching latest code...');

        try {
            const res = await fetch(`${API_BASE}/api/customers/unlock-inbox`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerOtp: session.securityOtp,
                    hotmailEmail: session.hotmailEmail,
                    shareOtp: session.shareOtp
                })
            });
            const data = await res.json();

            if (!res.ok) {
                session.step = 'waiting_share_otp';
                return ctx.reply(
                    '<b>Failed to unlock</b>\n\n' +
                    (data.error || 'Invalid Share OTP.') +
                    '\n\nPlease type your <b>Share OTP</b> again:',
                    { parse_mode: 'HTML' }
                );
            }

            session.verified = true;
            const emails = data.emails || [];

            // Display ONLY the latest email code
            await sendLatestEmailCard(ctx, emails);

        } catch (err) {
            console.error('Unlock error:', err.message);
            await ctx.reply('Server error. Please try again.');
        }
        return;
    }

    // Default response if already logged in
    if (session.verified) {
        return ctx.reply(
            '👇 Tap <b>🔄 Get Latest Code</b> to refresh, or <b>🚪 Logout</b>.',
            { parse_mode: 'HTML', ...loggedInKeyboard }
        );
    }

    // Not logged in
    await ctx.reply(
        '👋 Tap <b>🔐 Login with OTP</b> below to start.',
        {
            parse_mode: 'HTML',
            ...loggedOutKeyboard,
            ...Markup.inlineKeyboard([
                [Markup.button.callback('🔐 Login with OTP', 'action_login')]
            ])
        }
    );
});

// ─── Fetch Latest Email Function ─────────────────────────────────────────────
async function fetchAndSendLatestEmail(ctx) {
    const session = getSession(ctx.chat.id);

    if (!session.verified || !session.securityOtp || !session.hotmailEmail || !session.shareOtp) {
        return ctx.reply(
            '⚠️ You are not logged in.\n\nTap <b>🔐 Login with OTP</b> below:',
            {
                parse_mode: 'HTML',
                ...loggedOutKeyboard,
                ...Markup.inlineKeyboard([
                    [Markup.button.callback('🔐 Login with OTP', 'action_login')]
                ])
            }
        );
    }

    await ctx.reply('⏳ Checking for latest code...');

    try {
        const res = await fetch(`${API_BASE}/api/customers/unlock-inbox`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                customerOtp: session.securityOtp,
                hotmailEmail: session.hotmailEmail,
                shareOtp: session.shareOtp
            })
        });
        const data = await res.json();

        if (!res.ok) {
            if (res.status === 401) {
                session.verified = false;
                return ctx.reply(
                    '🔒 Session expired. Please log in again:',
                    {
                        parse_mode: 'HTML',
                        ...loggedOutKeyboard,
                        ...Markup.inlineKeyboard([
                            [Markup.button.callback('🔐 Login Again', 'action_login')]
                        ])
                    }
                );
            }
            return ctx.reply(`❌ Error: ${data.error || 'Could not fetch emails.'}`);
        }

        const emails = data.emails || [];
        await sendLatestEmailCard(ctx, emails);

    } catch (err) {
        console.error('Fetch error:', err.message);
        await ctx.reply('❌ Connection error. Tap 🔄 Get Latest Code to retry.');
    }
}

// ─── Helper: HTML & Link Utilities ───────────────────────────────────────────
function extractLinks(html) {
    if (!html) return [];
    const links = [];
    const seen = new Set();
    const regex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = regex.exec(html)) !== null) {
        const url = match[1].trim();
        const label = match[2].replace(/<[^>]+>/g, '').trim();
        if (!url || url.startsWith('mailto:') || url.startsWith('#')) continue;
        if (/unsubscribe|optout|opt-out|tracking|privacy|policy|footer|manage|terms/i.test(url)) continue;
        if (seen.has(url)) continue;
        seen.add(url);
        links.push({ url, label: label || 'Open Link' });
    }
    return links;
}

function stripHtml(html) {
    if (!html) return '';
    return html
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<\/div>/gi, '\n')
        .replace(/<\/tr>/gi, '\n')
        .replace(/<\/td>/gi, ' ')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function extractCode(text, subject = '') {
    if (!text && !subject) return null;
    const combined = `${subject} \n ${text}`;

    // 1. Look for labeled patterns
    const labeledRegex = /(?:code|otp|pin|verification|password|รหัส|رمز|código|passcode)[\s:=—\-–]*([0-9]{4,8})\b/i;
    const labeledMatch = combined.match(labeledRegex);
    if (labeledMatch) return labeledMatch[1];

    // 2. Look for standalone 4-8 digit numbers (ignoring years 2020-2030)
    const matches = combined.match(/\b\d{4,8}\b/g) || [];
    for (const m of matches) {
        const num = parseInt(m, 10);
        if (num >= 2020 && num <= 2030) continue;
        return m;
    }
    return null;
}

function extractCodeFromHtml(html) {
    if (!html) return null;

    const classMatch = html.match(/(?:code|otp|pin|token|passcode)["\x27]?[^>]*>[\s\n]*([0-9]{4,8})[\s\n]*</i);
    if (classMatch) return classMatch[1];

    const headingMatch = html.match(/<(?:h[1-4]|strong|b)[^>]*>[\s\n]*([0-9]{4,8})[\s\n]*<\/(?:h[1-4]|strong|b)>/i);
    if (headingMatch) {
        const num = parseInt(headingMatch[1], 10);
        if (!(num >= 2020 && num <= 2030)) return headingMatch[1];
    }

    const clean = html.replace(/<[^>]+>/g, ' ');
    const labeled = clean.match(/(?:temporary access code|verification code|your code is|login code|security code|passcode|code|otp|pin|รหัส|رمز)[\s:=—\-–]*([0-9]{4,8})\b/i);
    if (labeled) {
        const num = parseInt(labeled[1], 10);
        if (!(num >= 2020 && num <= 2030)) return labeled[1];
    }

    return null;
}

async function fetchCodeFromUrl(url) {
    if (!url || typeof url !== 'string') return null;

    try {
        const parsed = new URL(url);
        for (const [key, val] of parsed.searchParams.entries()) {
            if (/code|otp|pin/i.test(key) && /^[0-9]{4,8}$/.test(val)) {
                return val;
            }
        }
    } catch (_) {}

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        const res = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9'
            },
            redirect: 'follow',
            signal: controller.signal
        });
        clearTimeout(timeout);
        if (!res.ok) return null;
        const html = await res.text();
        return extractCodeFromHtml(html);
    } catch (e) {
        return null;
    }
}

// ─── Format and send ONLY the LAST UPDATED Email ─────────────────────────────
async function sendLatestEmailCard(ctx, emails) {
    if (!emails || emails.length === 0) {
        return ctx.reply(
            '<b>No emails found right now.</b>\n\nTap <b>Refresh</b> once the email arrives.',
            {
                parse_mode: 'HTML',
                ...loggedInKeyboard,
                ...Markup.inlineKeyboard([
                    [
                        Markup.button.callback('Refresh', 'action_refresh'),
                        Markup.button.callback('Logout', 'action_logout')
                    ]
                ])
            }
        );
    }

    // Take ONLY the latest email
    const e = emails[0];
    const subject = e.subject || '';
    const bodyHtml = e.body?.content || '';
    const links = extractLinks(bodyHtml);
    const bodyText = bodyHtml ? stripHtml(bodyHtml) : (e.bodyPreview || '');

    // Extract code from text or subject
    let code = extractCode(bodyText, subject);

    // If no code in text, try extracting from the verification link in background
    if (!code && links.length > 0) {
        const targetLink = links.find(l => /verify|code|travel|access|household|token|auth|confirm|login|signin/i.test(l.url)) || links[0];
        if (targetLink) {
            code = await fetchCodeFromUrl(targetLink.url);
        }
    }

    // Message shows ONLY the code
    let msg = '';
    if (code) {
        msg = `<b>Code:</b> <code>${escapeHtml(code)}</code>`;
    } else {
        const snippet = (bodyText || subject || 'No code found in latest email').slice(0, 160).trim();
        msg = `<i>${escapeHtml(snippet)}</i>`;
    }

    // Buttons: ONLY "Refresh" and "Logout" (no Open Link button)
    const inlineButtons = [
        [
            Markup.button.callback('Refresh', 'action_refresh'),
            Markup.button.callback('Logout', 'action_logout')
        ]
    ];

    await ctx.reply(msg, {
        parse_mode: 'HTML',
        ...loggedInKeyboard,
        ...Markup.inlineKeyboard(inlineButtons)
    });
}

// ─── Launch ───────────────────────────────────────────────────────────────────
if (!global.__telegramBotLaunched) {
    global.__telegramBotLaunched = true;
    bot.launch()
        .then(() => {
            console.log('🤖 Telegram bot is running at t.me/hotprohhbot');
            console.log(`📡 API: ${API_BASE}`);
        })
        .catch(err => {
            console.error('❌ Failed to start Telegram bot:', err.message);
        });

    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
}

module.exports = bot;
