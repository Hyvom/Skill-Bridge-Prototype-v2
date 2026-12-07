
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = '';
  email = '';
  subject = '';
  message = '';
  submitted = false;

  activeFaq = 0;

  faqs = [
    {
      question: 'What is SkillBridge?',
      answer: 'SkillBridge connects students and businesses to create learning, collaboration and professional opportunities.',
    },
    {
      question: 'Who can join SkillBridge?',
      answer: 'Students looking for opportunities and businesses interested in discovering new talents can join.',
    },
    {
      question: 'Is SkillBridge free for students?',
      answer: 'You can register as a student and explore the opportunities available on the platform.',
    },
    {
      question: 'How can businesses collaborate?',
      answer: 'Businesses can connect with students, share project opportunities and discover emerging talent.',
    },
    {
      question: 'Can businesses collaborate with students?',
      answer: 'Yes! Collaboration is at the heart of SkillBridge. Businesses can share ideas and work with student talents.',
    },
    {
      question: 'How do I submit a project?',
      answer: 'You can contact our team to discuss your project and possible collaboration.',
    },
  ];

  toggleFaq(index: number) {
    this.activeFaq = this.activeFaq === index ? -1 : index;
  }

  onSubmit() {
    if (!this.name || !this.email || !this.message) {
      return;
    }

    this.submitted = true;

    console.log('Contact message:', {
      name: this.name,
      email: this.email,
      subject: this.subject,
      message: this.message,
    });
  }
}
