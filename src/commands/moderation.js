import { SlashCommandBuilder, PermissionsBitField } from 'discord.js';

export const moderationCommands = [
    // USER-TERMINATE: Multi-action moderation command
    new SlashCommandBuilder()
        .setName('user-terminate')
        .setDescription('Take moderation action on a user (ban/kick/timeout/mute)')
        .addStringOption(option =>
            option
                .setName('action')
                .setDescription('The moderation action to perform')
                .setRequired(true)
                .addChoices(
                    { name: 'Ban', value: 'ban' },
                    { name: 'Kick', value: 'kick' },
                    { name: 'Timeout', value: 'timeout' },
                    { name: 'Mute', value: 'mute' }
                ))
        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('The user to take action on')
                .setRequired(true))
        .addStringOption(option =>
            option
                .setName('duration')
                .setDescription('Duration for timeout/mute (not needed for kick)')
                .setRequired(false)
                .addChoices(
                    { name: '1 minute', value: '1m' },
                    { name: '5 minutes', value: '5m' },
                    { name: '10 minutes', value: '10m' },
                    { name: '1 hour', value: '1h' },
                    { name: '12 hours', value: '12h' },
                    { name: '1 day', value: '1d' },
                    { name: '7 days', value: '7d' },
                    { name: 'Permanent', value: 'permanent' },
                    { name: 'Custom', value: 'custom' }
                ))
        .addStringOption(option =>
            option
                .setName('custom_duration')
                .setDescription('Custom duration format: <number><s|m|h|d> (e.g., 30m, 2h, 3d)')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('Reason for the action (optional)')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('delete_messages')
                .setDescription('Delete message history (ban only)')
                .setRequired(false)
                .addChoices(
                    { name: 'Last 1 hour', value: '1h' },
                    { name: 'Last 12 hours', value: '12h' },
                    { name: 'Last 7 days', value: '7d' },
                    { name: 'Last 14 days', value: '14d' }
                ))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ModerateMembers),

    // USER-WARN: Warning command
    new SlashCommandBuilder()
        .setName('user-warn')
        .setDescription('Warn a user and optionally delete their messages')
        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('The user to warn')
                .setRequired(true))
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('Reason for the warning (optional)')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('delete_messages')
                .setDescription('Delete message history')
                .setRequired(false)
                .addChoices(
                    { name: 'Last 1 hour', value: '1h' },
                    { name: 'Last 12 hours', value: '12h' },
                    { name: 'Last 7 days', value: '7d' },
                    { name: 'Last 14 days', value: '14d' }
                ))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ModerateMembers),


    new SlashCommandBuilder()
        .setName('autoresponse')
        .setDescription('Auto-respond to triggers: add/remove/list (mod only)')
        .addStringOption(option =>
            option
                .setName('action')
                .setDescription('add = create trigger, remove = delete trigger, list = show all triggers')
                .setRequired(true)
                .addChoices(
                    { name: 'add', value: 'add' },
                    { name: 'remove', value: 'remove' },
                    { name: 'list', value: 'list' }
                ))
        .addStringOption(option =>
            option
                .setName('trigger')
                .setDescription('Trigger word (required for add/remove, e.g., "hello")')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('type')
                .setDescription('Response type: text = custom message, emoji = react with emoji (required for add)')
                .setRequired(false)
                .addChoices(
                    { name: 'text', value: 'text' },
                    { name: 'emoji', value: 'emoji' }
                ))
        .addStringOption(option =>
            option
                .setName('response')
                .setDescription('For text: write custom response | For emoji: reaction emoji')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('select_from_backup')
                .setDescription('For text type: select a saved custom message instead of typing')
                .setRequired(false)
                .setAutocomplete(true))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageMessages),

    new SlashCommandBuilder()
        .setName('welcome')
        .setDescription('Manage welcome messages (mod only)')
        .addSubcommand(subcommand =>
            subcommand
                .setName('enable')
                .setDescription('Enable welcomes: set channel, delay (5s/1m/1h), view messages')
                .addChannelOption(option =>
                    option.setName('setchannel')
                        .setDescription('Channel where welcome messages are sent to new members')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('delaytime')
                        .setDescription('Delay before sending welcome (e.g., 5s, 10s, 1m, 1h) - default is 120s')
                        .setRequired(false))
                .addBooleanOption(option =>
                    option.setName('list')
                        .setDescription('Show sample of welcome messages available (yes/no)')
                        .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('disable')
                .setDescription('Disable welcome messages - new members won\'t receive greetings'))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageGuild),

    new SlashCommandBuilder()
        .setName('afklist')
        .setDescription('View all AFK users (mod only)')
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageGuild),

    new SlashCommandBuilder()
        .setName('send')
        .setDescription('Send a formatted message using Component V2 container (mod only)')
        .addStringOption(option =>
            option
                .setName('title')
                .setDescription('Title for the message (optional)')
                .setRequired(false))
        .addAttachmentOption(option =>
            option
                .setName('thumbnail')
                .setDescription('Thumbnail for title section (optional)')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('content')
                .setDescription('First content section (optional)')
                .setRequired(false))
        .addStringOption(option =>
            option
                .setName('content2')
                .setDescription('Second content section (optional)')
                .setRequired(false))
        .addAttachmentOption(option =>
            option
                .setName('thumbnail3')
                .setDescription('Thumbnail for second content section (optional)')
                .setRequired(false))
        .addAttachmentOption(option =>
            option
                .setName('media')
                .setDescription('Media for gallery section (optional)')
                .setRequired(false))
        .addChannelOption(option =>
            option
                .setName('channel')
                .setDescription('Target channel to send message to (optional, defaults to current channel)')
                .setRequired(false))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageMessages),

    new SlashCommandBuilder()
        .setName('blacklist-system')
        .setDescription('Configure blacklist system with button and role selector')
        .addRoleOption(option =>
            option
                .setName('role')
                .setDescription('Select the role to assign to blacklisted users')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageGuild),

    new SlashCommandBuilder()
        .setName('blacklist')
        .setDescription('Add a user to the blacklist')
        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('User to add to blacklist')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageGuild)
];
