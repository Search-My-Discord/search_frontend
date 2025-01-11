export interface DiscordMessage {
  id: string;
  author_id: string;
  author: string;
  content: string;
  guild_id: string;
  guild_name: string;
  channel_id: string;
  channel_name: string | null;
  channel_type: string;
  parent_id: string | null;
  parent_name: string | null;
  created_at: string;
  edited_at: string | null;
  timestamp: number;
  jump_url: string;
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface FilterState {
  author_id: string;
  author: string;
  guild_id: string;
  guild_name: string;
  channel_id: string;
  channel_name: string;
  channel_type: string;
  parent_id: string;
  parent_name: string;
}
