---
layout: ../../layouts/Policy.astro
title: "Courier: Privacy Policy"
description: "What data the Courier Discord bot stores, why, and how to get it deleted."
---

# Courier: Privacy Policy

Last updated: 16 December 2026

Courier is a Discord bot for Dota 2 communities, run by Yevhenii Mazurenko (Bratislava, Slovakia). This page explains what data the bot stores, why, and how to get it deleted.

## What the bot stores

| Data | When it is saved | Why |
|---|---|---|
| Server ID and the server's bot settings (language, bot nickname, party channel, reminder role, navigation channels and footer) | When the bot is set up on a server or an admin changes a setting with `/settings` | To remember how the bot is set up on that server |
| Your Discord user ID, the server ID and the Dota nickname you typed | When you set your nickname with the bot's button | To set and keep your server nickname, and to know who still has to set one (`/remind`) |
| Your Discord user ID and your Dota 2 account ID | When you run `/dota_link` | To show your profile with `/profile` without asking for the ID every time |

The bot does **not** store message content, does not read private messages and does not sell or share data with anyone.

Party cards (`/party`) and role menus live only in Discord messages; the bot keeps no separate copy of who joined.

## Data the bot sees but does not save

To work, the bot uses the Server Members intent: it sees the member list of servers it is added to, so it can rename members and hand out roles. This list is not written to the database.

The bot's console log can contain a server name or a member's Discord name when an error happens (for example "no permission to change the nickname of …"). The log is kept on the bot's computer only and is used for fixing errors.

## Third parties

- **Discord** delivers all messages and commands. Discord's own privacy policy applies to your Discord account.
- **OpenDota** (api.opendota.com): when you use `/profile` or `/dota_link`, the bot sends your Dota 2 account ID to the public OpenDota API to load your rank, win rate and recent matches. Only the account ID is sent, never your Discord data.

## Where the data is kept

In a local SQLite database on the computer that runs the bot, in Slovakia (EU). It is not uploaded to any cloud service.

## How long

Data is kept while the bot is in use on your server. You can ask for deletion at any time (see below). If the bot is shut down for good, the database will be deleted.

## Your rights and deletion

You can ask what data the bot has about you, ask to correct it or ask to delete it. Write to **siteflow17@gmail.com** with your Discord user ID (and the server, if it is about one server). Requests are handled within 30 days, usually much sooner.

Server admins can ask to delete all data of their server the same way. Removing the bot from a server stops any new data from being saved there.

You can also file a complaint with the Slovak data protection authority (Úrad na ochranu osobných údajov SR, dataprotection.gov.sk).

## Children

The bot is meant for people who are allowed to use Discord under Discord's rules. It does not knowingly collect extra data about children.

## Changes

If this policy changes, the new version will be published here with a new date.
