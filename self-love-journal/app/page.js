'use client';

import { useState } from 'react';

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Self-Love-Journal-for-Women-KDP-Blueprint.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Self-Love Journal for Women</h1>
        <p style={styles.subtitle}>
          Complete KDP Blueprint - Ready to Publish
        </p>
        <p style={styles.description}>
          30 Days of Daily Affirmations, Guided Prompts, and Self-Care Exercises to Build Confidence and Inner Strength
        </p>
        <button
          onClick={generatePDF}
          disabled={isGenerating}
          style={{
            ...styles.button,
            opacity: isGenerating ? 0.7 : 1,
            cursor: isGenerating ? 'wait' : 'pointer'
          }}
        >
          {isGenerating ? 'Generating PDF...' : 'Download Complete Blueprint PDF'}
        </button>
      </div>

      <div style={styles.content}>
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📚 What's Included</h2>
          <ul style={styles.list}>
            <li><strong>Professional Book Cover Design</strong> - Eye-catching cover ready for KDP</li>
            <li><strong>30 Daily Journal Pages</strong> - Structured prompts for self-love & growth</li>
            <li><strong>Daily Affirmations</strong> - Positive statements to boost confidence</li>
            <li><strong>Gratitude Sections</strong> - Space to reflect on blessings</li>
            <li><strong>Self-Care Activities</strong> - Actionable exercises for wellbeing</li>
            <li><strong>Progress Tracking</strong> - Monitor your self-love journey</li>
            <li><strong>KDP Publishing Guide</strong> - Step-by-step upload instructions</li>
            <li><strong>Marketing Keywords</strong> - SEO-optimized for Amazon visibility</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>🎯 Target Audience</h2>
          <p style={styles.text}>
            Women aged 18-45 interested in self-improvement, self-care, mental wellness, and journaling.
            Perfect for those motivated to invest in their confidence, mindset, and personal growth.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>💡 Key Features</h2>
          <div style={styles.features}>
            <div style={styles.feature}>
              <h3>Daily Structure</h3>
              <p>Each day includes affirmations, gratitude prompts, journal questions, and self-care activities</p>
            </div>
            <div style={styles.feature}>
              <h3>Beautiful Design</h3>
              <p>Professional layout with calming colors and elegant typography</p>
            </div>
            <div style={styles.feature}>
              <h3>KDP Ready</h3>
              <p>Formatted to Amazon KDP specifications with proper margins and sizing</p>
            </div>
            <div style={styles.feature}>
              <h3>Complete Blueprint</h3>
              <p>Everything you need including title, subtitle, keywords, and publishing guide</p>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📖 Sample Journal Structure</h2>
          <div style={styles.sampleDay}>
            <h3>Day 1: Embracing Your Worth</h3>
            <p><strong>Today's Affirmation:</strong> "I am worthy of love, respect, and all good things in life."</p>
            <p><strong>Gratitude Moment:</strong> What are three things you're grateful for today?</p>
            <p><strong>Reflection Prompt:</strong> What does self-love mean to you? How do you want to show up for yourself?</p>
            <p><strong>Self-Care Activity:</strong> Take 5 minutes for deep breathing or meditation</p>
          </div>
        </section>

        <div style={styles.cta}>
          <h2 style={styles.ctaTitle}>Ready to Download Your Complete Blueprint?</h2>
          <button
            onClick={generatePDF}
            disabled={isGenerating}
            style={{
              ...styles.button,
              ...styles.ctaButton,
              opacity: isGenerating ? 0.7 : 1,
              cursor: isGenerating ? 'wait' : 'pointer'
            }}
          >
            {isGenerating ? 'Generating PDF...' : 'Get Your KDP Blueprint Now'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #ffeef8 0%, #e8d8f0 100%)',
  },
  hero: {
    textAlign: 'center',
    padding: '80px 20px 60px',
    background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    color: '#fff',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
  },
  subtitle: {
    fontSize: '1.5rem',
    fontWeight: '500',
    margin: '0 0 15px 0',
  },
  description: {
    fontSize: '1.1rem',
    maxWidth: '800px',
    margin: '0 auto 40px',
    lineHeight: '1.6',
  },
  button: {
    backgroundColor: '#fff',
    color: '#d63384',
    border: 'none',
    padding: '18px 40px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    borderRadius: '50px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  content: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: '15px',
    padding: '40px',
    marginBottom: '30px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '2rem',
    color: '#d63384',
    marginBottom: '20px',
  },
  list: {
    fontSize: '1.1rem',
    lineHeight: '2',
    color: '#333',
  },
  text: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#333',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  feature: {
    backgroundColor: '#ffeef8',
    padding: '25px',
    borderRadius: '10px',
    textAlign: 'center',
  },
  sampleDay: {
    backgroundColor: '#f8f9fa',
    padding: '30px',
    borderRadius: '10px',
    borderLeft: '5px solid #d63384',
  },
  cta: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: '#fff',
    borderRadius: '15px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  ctaTitle: {
    fontSize: '2rem',
    color: '#d63384',
    marginBottom: '30px',
  },
  ctaButton: {
    fontSize: '1.2rem',
    padding: '20px 50px',
  },
};
