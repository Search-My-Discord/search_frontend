import React, { memo } from 'react';
import { DiscordMessage } from '../types';
import { formatDateTime } from '../utils/date';

/* eslint-disable react/prop-types */

interface MessageCardProps {
  message: DiscordMessage;
}

export const MessageCard: React.FC<MessageCardProps> = memo(({ message }) => (
  <div className="bg-white rounded-lg shadow-md p-4 mb-4">
    <div className="mb-4 p-3 bg-gray-50 rounded-md max-h-36 overflow-y-auto">
      <h3 className="text-blue-600 mb-2">Content</h3>
      <p className="whitespace-pre-wrap break-words">{message.content}</p>
    </div>

    <dl className="grid grid-cols-2 gap-4">
      {[
        ['Author', message.author],
        ['Author ID', message.author_id],
        ['Guild Name', message.guild_name],
        ['Guild ID', message.guild_id],
        ['Channel Name', message.channel_name || 'N/A'],
        ['Channel ID', message.channel_id],
        ['Parent Name', message.parent_name || 'N/A'],
        ['Parent ID', message.parent_id || 'N/A'],
        ['Created at', formatDateTime(message.created_at)],
        [
          'Edited at',
          message.edited_at ? formatDateTime(message.edited_at) : 'N/A',
        ],
        ['Channel Type', message.channel_type],
      ].map(([label, value]) => (
        <div key={label}>
          <dt className="font-semibold">{label}</dt>
          <dd className="text-gray-600">{value}</dd>
        </div>
      ))}
    </dl>

    <div className="mt-4">
      <a
        href={message.jump_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 font-semibold 
                         transition-colors duration-200"
      >
        Jump to the Message →
      </a>
    </div>
  </div>
));

MessageCard.displayName = 'MessageCard';
