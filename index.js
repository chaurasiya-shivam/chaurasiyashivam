#!/usr/bin/env node

const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const CYAN = "\x1b[36m";
const GREEN = "\x1b[32m";
const BLUE = "\x1b[34m";
const MAGENTA = "\x1b[35m";
const WHITE = "\x1b[97m";
const GRAY = "\x1b[90m";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
    console.log(`
${MAGENTA}${BOLD}⚡ SHIVAM'S CLI PORTFOLIO — HELP MENU ⚡${RESET}
${GRAY}Usage:${RESET} npx chaurasiyashivam [command]

${CYAN}Commands:${RESET}
  ${WHITE}(none)${RESET}       Display the main portfolio card
  ${WHITE}--help, -h${RESET}   Show this help screen (you're looking at it)
  ${WHITE}--hire${RESET}       Unlock secret employment mode 🧠💸
  ${WHITE}--coffee${RESET}     Send a virtual espresso to fuel more bugs ☕
`);
    process.exit(0);
}

if (args.includes("--hire")) {
    console.log(`\n${GREEN}${BOLD}🚨 ALERT: RECRUITER DETECTED 🚨${RESET}`);
    console.log(`${WHITE}Status:${RESET} Ready to build cool stuff and break production on Fridays.`);
    console.log(`${CYAN}Contact:${RESET} shivam90810@gmail.com`);
    process.exit(0);
}

if (args.includes("--coffee")) {
    console.log(`\n${MAGENTA}☕ Brew status: 99% caffeine, 1% actual human energy. Thanks for checking!${RESET}\n`);
    process.exit(0);
}

const link = (label, url) => `${CYAN}${label.padEnd(10)}${RESET} ${DIM}→${RESET} ${WHITE}${url}${RESET}`;

console.log(`
${CYAN}${BOLD}╭──────────────────────────────────────────────────────╮${RESET}
${CYAN}${BOLD}│${RESET}                                                        ${CYAN}${BOLD}│${RESET}
${CYAN}${BOLD}│${RESET}   ${MAGENTA}${BOLD}🚀 Chaurasiya Shivam${RESET}                                  ${CYAN}${BOLD}│${RESET}
${CYAN}${BOLD}│${RESET}   ${WHITE}💻 Software Developer${RESET}                                 ${CYAN}${BOLD}│${RESET}
${CYAN}${BOLD}│${RESET}   ${GRAY}📍 India${RESET}                                              ${CYAN}${BOLD}│${RESET}
${CYAN}${BOLD}│${RESET}                                                        ${CYAN}${BOLD}│${RESET}
${CYAN}${BOLD}╰──────────────────────────────────────────────────────╯${RESET}
`);

console.log(`${BOLD}${BLUE}🔥 ABOUT ME${RESET}`);
console.log(`  ${WHITE}Obsessed with turning caffeine into clean code, building${RESET}`);
console.log(`  ${WHITE}developer tools, and shipping things that actually work.${RESET}\n`);

console.log(`${BOLD}${BLUE}⚡ CORE TECH STACK${RESET}`);
console.log(`  ${GRAY}Languages:${RESET}  Python`);
console.log(`  ${GRAY}Frontend:${RESET}    TailwindCSS`);
console.log(`  ${GRAY}Backend:${RESET}    Node.js · MongoDB`);



console.log(`${BOLD}${BLUE}🌐 PLUGINS & SOCIALS${RESET}`);
console.log(`  ${link("GitHub", "https://github.com/chaurasiya-shivam")}`);
console.log(`  ${link("LinkedIn", "https://www.linkedin.com/in/shivam-choursiya-903ba4357/")}`);
console.log(`  ${link("Email", "shivam90810@gmailcom")}`);

console.log(`\n${GRAY}💡 Pro-tip: Run ${WHITE}npx chaurasiyashivam --hire${GRAY} to skip the small talk.${RESET}\n`);