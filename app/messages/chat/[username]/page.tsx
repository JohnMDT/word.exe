'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { profiles } from '@/lib/mock-data';
import { BackIcon, PhoneIcon, VideoCallIcon, InfoIcon } from '@/components/icons';

const fakeChats: Record<string, { from: 'user' | 'them'; text: string; time: string }[]> = {
  default: [
    { from: 'them', text: 'Hey! Love your content 😊', time: '2:30 PM' },
    { from: 'user', text: 'Thanks so much! Means a lot 🙏', time: '2:32 PM' },
    { from: 'them', text: 'Do you have any tips for beginners?', time: '2:33 PM' },
    { from: 'user', text: 'Just start posting consistently! Quality comes with practice', time: '2:35 PM' },
    { from: 'them', text: 'That\'s great advice, thanks!', time: '2:36 PM' },
    { from: 'user', text: 'No problem! Feel free to DM anytime', time: '2:38 PM' },
  ],
};

export default function ChatPage() {
  const params = useParams();
  const username = params.username as string;
  const profile = profiles.find((p) => p.username === username) || profiles[0];
  const chatMessages = fakeChats.default;
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(chatMessages);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { from: 'user', text: newMessage, time: 'now' }]);
    setNewMessage('');
    // Simulate AI typing response
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'them', text: 'That\'s awesome! 🙌', time: 'now' }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[100dvh]">
      {/* Chat header */}
      <header className="flex items-center justify-between h-[44px] px-4 border-b border-[var(--ig-separator)] bg-[var(--ig-bg)] flex-shrink-0">
        <div className="flex items-center gap-[12px]">
          <Link href="/messages" className="active:opacity-60">
            <BackIcon />
          </Link>
          <div className="flex items-center gap-[10px]">
            <div className="relative">
              <Image
                src={profile.profilePicUrl}
                alt={profile.username}
                width={32}
                height={32}
                className="w-[32px] h-[32px] rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-[10px] h-[10px] bg-[var(--ig-green)] rounded-full border-[2px] border-[var(--ig-bg)]" />
            </div>
            <div>
              <span className="text-[15px] font-semibold block leading-[18px]">{profile.displayName}</span>
              <span className="text-[11px] text-[var(--ig-text-secondary)]">Active now</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[16px]">
          <button className="active:opacity-60"><PhoneIcon /></button>
          <button className="active:opacity-60"><VideoCallIcon /></button>
          <button className="active:opacity-60"><InfoIcon /></button>
        </div>
      </header>

      {/* Profile card at top of chat */}
      <div className="flex flex-col items-center py-[24px] flex-shrink-0">
        <Image
          src={profile.profilePicUrl}
          alt={profile.username}
          width={96}
          height={96}
          className="w-[96px] h-[96px] rounded-full object-cover"
        />
        <span className="text-[16px] font-bold mt-[12px]">{profile.displayName}</span>
        <span className="text-[13px] text-[var(--ig-text-secondary)]">{profile.username} · Instagram</span>
        <Link
          href={`/profile/${profile.username}`}
          className="mt-[12px] h-[32px] px-[16px] rounded-[8px] bg-[var(--ig-bg-elevated)] border border-[var(--ig-border)] text-[13px] font-semibold flex items-center"
        >
          View Profile
        </Link>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 hide-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex mb-[4px] ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'them' && (
              <Image
                src={profile.profilePicUrl}
                alt=""
                width={28}
                height={28}
                className="w-[28px] h-[28px] rounded-full object-cover mr-[8px] self-end flex-shrink-0"
              />
            )}
            <div
              className={`max-w-[65%] px-[16px] py-[8px] text-[14px] leading-[20px] ${
                msg.from === 'user'
                  ? 'bg-[#3797f0] text-white rounded-[22px] rounded-br-[4px]'
                  : 'bg-[var(--ig-bg-elevated)] border border-[var(--ig-border)] rounded-[22px] rounded-bl-[4px]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Message input */}
      <div className="flex-shrink-0 px-4 py-[10px] border-t border-[var(--ig-separator)] bg-[var(--ig-bg)]">
        <div className="flex items-center gap-[12px] h-[44px] px-[16px] border border-[var(--ig-border)] rounded-full">
          <button className="text-[var(--ig-blue)] flex-shrink-0">
            <svg height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
              <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z" />
            </svg>
          </button>
          <input
            type="text"
            placeholder="Message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent text-[14px] outline-none placeholder-[var(--ig-text-tertiary)]"
          />
          {newMessage.trim() ? (
            <button onClick={handleSend} className="text-[var(--ig-blue)] text-[14px] font-semibold flex-shrink-0">
              Send
            </button>
          ) : (
            <div className="flex items-center gap-[16px] flex-shrink-0">
              <button className="active:opacity-60">
                <svg height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
                  <path d="M6.549 5.013A1.557 1.557 0 1 0 8.106 6.57a1.557 1.557 0 0 0-1.557-1.557Z" />
                  <path d="m2 18.605 3.901-3.9a.908.908 0 0 1 1.284 0l2.807 2.806a.908.908 0 0 0 1.283 0l5.534-5.534a.908.908 0 0 1 1.283 0l3.905 3.905" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
                  <path d="M18.44 2.004H5.56a3.556 3.556 0 0 0-3.556 3.556v12.888a3.556 3.556 0 0 0 3.556 3.556h12.88a3.556 3.556 0 0 0 3.556-3.556V5.56a3.556 3.556 0 0 0-3.556-3.556Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
