import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Message {
  id: number;
  text: string;
  timestamp: string;
  isSent: boolean;
  isRead?: boolean;
}

interface Conversation {
  id: number;
  companyName: string;
  companyAvatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  online: boolean;
  messages: Message[];
}

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.css'
})
export class MessagesComponent implements OnInit {
  conversations: Conversation[] = [
    {
      id: 1,
      companyName: 'Tech Solutions Inc.',
      companyAvatar: 'TS',
      lastMessage: 'Thanks for your interest.',
      timestamp: '10:24 AM',
      unread: true,
      online: true,
      messages: [
        { id: 1, text: 'Hi! We\'re interested in your project.', timestamp: '10:20 AM', isSent: false },
        { id: 2, text: 'Great! I\'ll share more details about the customization.', timestamp: '10:22 AM', isSent: true, isRead: true },
        { id: 3, text: 'Thanks for your interest.', timestamp: '10:24 AM', isSent: false }
      ]
    },
    {
      id: 2,
      companyName: 'Digital Creators',
      companyAvatar: 'DC',
      lastMessage: 'Can you add a 3D version?',
      timestamp: 'Yesterday',
      unread: false,
      online: false,
      messages: [
        { id: 1, text: 'Hello! I saw your design project.', timestamp: 'Yesterday, 2:15 PM', isSent: false },
        { id: 2, text: 'Thanks! What would you like to know?', timestamp: 'Yesterday, 2:20 PM', isSent: true, isRead: true },
        { id: 3, text: 'Can you add a 3D version?', timestamp: 'Yesterday, 2:25 PM', isSent: false }
      ]
    },
    {
      id: 3,
      companyName: 'StartUp Hub',
      companyAvatar: 'SH',
      lastMessage: 'Great! Let\'s proceed.',
      timestamp: 'Mon, Nov 3',
      unread: false,
      online: true,
      messages: [
        { id: 1, text: 'We need a website for our startup.', timestamp: 'Mon, Nov 3, 9:00 AM', isSent: false },
        { id: 2, text: 'I can help with that. What\'s your timeline?', timestamp: 'Mon, Nov 3, 9:15 AM', isSent: true, isRead: true },
        { id: 3, text: 'We need it in 3 weeks.', timestamp: 'Mon, Nov 3, 9:20 AM', isSent: false },
        { id: 4, text: 'That works for me. Let me prepare a proposal.', timestamp: 'Mon, Nov 3, 9:25 AM', isSent: true, isRead: true },
        { id: 5, text: 'Great! Let\'s proceed.', timestamp: 'Mon, Nov 3, 9:30 AM', isSent: false }
      ]
    },
    {
      id: 4,
      companyName: 'Creative Agency',
      companyAvatar: 'CA',
      lastMessage: 'Perfect, thank you!',
      timestamp: 'Sun, Nov 2',
      unread: false,
      online: false,
      messages: [
        { id: 1, text: 'Hi! We love your portfolio.', timestamp: 'Sun, Nov 2, 4:00 PM', isSent: false },
        { id: 2, text: 'Thank you! What project are you working on?', timestamp: 'Sun, Nov 2, 4:10 PM', isSent: true, isRead: true },
        { id: 3, text: 'We need branding materials for a new product.', timestamp: 'Sun, Nov 2, 4:15 PM', isSent: false },
        { id: 4, text: 'I can help with that. Let me send you some samples.', timestamp: 'Sun, Nov 2, 4:20 PM', isSent: true, isRead: true },
        { id: 5, text: 'Perfect, thank you!', timestamp: 'Sun, Nov 2, 4:25 PM', isSent: false }
      ]
    }
  ];

  selectedConversation: Conversation | null = null;
  newMessageText: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Select first conversation by default
    if (this.conversations.length > 0) {
      this.selectConversation(this.conversations[0]);
    }
  }

  selectConversation(conversation: Conversation): void {
    this.selectedConversation = conversation;
    // Mark as read when opened
    conversation.unread = false;
  }

  sendMessage(): void {
    if (!this.newMessageText.trim() || !this.selectedConversation) return;

    const newMessage: Message = {
      id: this.selectedConversation.messages.length + 1,
      text: this.newMessageText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      isSent: true,
      isRead: false
    };

    this.selectedConversation.messages.push(newMessage);
    this.selectedConversation.lastMessage = this.newMessageText;
    this.selectedConversation.timestamp = 'Just now';
    
    this.newMessageText = '';
    
    // Scroll to bottom of messages
    setTimeout(() => {
      const messageContainer = document.querySelector('.messages-container');
      if (messageContainer) {
        messageContainer.scrollTop = messageContainer.scrollHeight;
      }
    }, 0);
  }

  startVideoCall(): void {
    console.log('Starting video call with', this.selectedConversation?.companyName);
  }

  startVoiceCall(): void {
    console.log('Starting voice call with', this.selectedConversation?.companyName);
  }

  openAttachments(): void {
    console.log('Open attachments');
  }

  openEmoji(): void {
    console.log('Open emoji picker');
  }

  // Navigation methods
  navigateToHome(): void {
    this.router.navigate(['/student-dashboard']);
  }

  navigateToProjects(): void {
    this.router.navigate(['/my-projects']);
  }

  navigateToRequests(): void {
    this.router.navigate(['/requests']);
  }

  navigateToMessages(): void {
    this.router.navigate(['/messages']);
  }

  navigateToCalendar(): void {
    console.log('Navigate to calendar');
  }

  navigateToOrders(): void {
    this.router.navigate(['/my-orders']);
  }

  navigateToEarnings(): void {
    console.log('Navigate to earnings');
  }

  navigateToSettings(): void {
    console.log('Navigate to settings');
  }

  logout(): void {
    console.log('Logout');
    this.router.navigate(['/login']);
  }
}
