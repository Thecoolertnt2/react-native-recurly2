import activity from "../assets/menu.png";
import androidIcon from "../assets/android-icon-monochrome.png";
import claude from "../assets/claude.png";
import dropbox from "../assets/dropbox.png";
import expoBadge from "../assets/expo-badge-white.png";
import figma from "../assets/figma.png";
import github from "../assets/github.png";
import home from "../assets/home.png";
import medium from "../assets/medium.png";
import menu from "../assets/menu.png";
import notion from "../assets/notion.png";
import openai from "../assets/openai.png";
import plus from "../assets/plus.png";
import setting from "../assets/setting.png";
import spotify from "../assets/spotify.png";
import wallet from "../assets/wallet.png";

export const icons = {
    home,
    wallet,
    setting,
    activity,
    androidIcon,
    expoBadge,
    menu,
    plus,
    notion,
    dropbox,
    openai,
    medium,
    figma,
    spotify,
    github,
    claude,
} as const;

export type IconKey = keyof typeof icons;