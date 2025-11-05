import { jsPDF } from 'jspdf';

export async function POST() {
  try {
    const doc = new jsPDF({
      unit: 'in',
      format: [6, 9], // Standard KDP journal size
    });

    let pageNum = 0;

    // Helper function to add a new page
    const addNewPage = () => {
      if (pageNum > 0) {
        doc.addPage();
      }
      pageNum++;
    };

    // Helper function for text wrapping
    const addWrappedText = (text, x, y, maxWidth, lineHeight = 0.2) => {
      const lines = doc.splitTextToSize(text, maxWidth);
      doc.text(lines, x, y);
      return y + (lines.length * lineHeight);
    };

    // ===== COVER PAGE =====
    // Gradient background simulation with pink tones
    doc.setFillColor(255, 182, 193); // Light pink
    doc.rect(0, 0, 6, 9, 'F');

    doc.setFillColor(255, 105, 180); // Hot pink - top gradient
    doc.rect(0, 0, 6, 3, 'F');

    doc.setFillColor(255, 192, 203); // Pink - middle
    for (let i = 0; i < 30; i++) {
      doc.setFillColor(255, 105 + i * 3, 180 + i * 2);
      doc.rect(0, 3 + i * 0.1, 6, 0.1, 'F');
    }

    // Decorative elements
    doc.setFillColor(255, 255, 255, 0.3);
    doc.circle(1, 1.5, 0.8, 'F');
    doc.circle(5, 7.5, 0.6, 'F');
    doc.circle(0.5, 7, 0.5, 'F');

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(36);
    doc.setFont('helvetica', 'bold');
    doc.text('Self-Love', 3, 3.5, { align: 'center' });
    doc.text('Journal', 3, 4.2, { align: 'center' });

    doc.setFontSize(24);
    doc.setFont('helvetica', 'normal');
    doc.text('for Women', 3, 4.8, { align: 'center' });

    // Subtitle
    doc.setFontSize(11);
    doc.setFont('helvetica', 'italic');
    const subtitle = '30 Days of Daily Affirmations,';
    const subtitle2 = 'Guided Prompts & Self-Care Exercises';
    doc.text(subtitle, 3, 6, { align: 'center' });
    doc.text(subtitle2, 3, 6.3, { align: 'center' });

    // Decorative line
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.02);
    doc.line(1.5, 5.5, 4.5, 5.5);

    // Bottom text
    doc.setFontSize(9);
    doc.text('Build Confidence • Inner Strength • Self-Worth', 3, 8, { align: 'center' });

    // ===== INTRODUCTION PAGE =====
    addNewPage();
    doc.setFillColor(255, 250, 250);
    doc.rect(0, 0, 6, 9, 'F');

    doc.setTextColor(214, 51, 132);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('Welcome to Your', 3, 1, { align: 'center' });
    doc.text('Self-Love Journey', 3, 1.5, { align: 'center' });

    doc.setTextColor(51, 51, 51);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');

    let yPos = 2.2;
    const intro = [
      'Dear Beautiful Soul,',
      '',
      'Welcome to your 30-day journey of self-discovery, growth, and unconditional self-love. This journal is your sacred space to nurture your relationship with the most important person in your life—YOU.',
      '',
      'Self-love is not selfish; it\'s essential. It\'s the foundation for confidence, healthy relationships, and a fulfilling life. Through daily affirmations, gratitude practice, and thoughtful reflection, you\'ll cultivate a deeper appreciation for who you are.',
      '',
      'How to Use This Journal:',
      '• Set aside 10-15 minutes each day',
      '• Find a quiet, comfortable space',
      '• Be honest and authentic in your responses',
      '• Complete the daily affirmation, gratitude, reflection, and self-care activity',
      '• There are no wrong answers—this is YOUR journey',
      '',
      'Remember: You are worthy. You are enough. You are deserving of all the love and happiness life has to offer.',
      '',
      'With love and encouragement,',
      'Your journey begins now ✨'
    ];

    intro.forEach(line => {
      if (line.startsWith('•')) {
        doc.text(line, 0.7, yPos);
      } else {
        yPos = addWrappedText(line, 0.5, yPos, 5);
      }
      yPos += 0.25;
    });

    // ===== 30 DAILY JOURNAL PAGES =====
    const days = [
      {
        title: 'Embracing Your Worth',
        affirmation: 'I am worthy of love, respect, and all good things in life.',
        prompt: 'What does self-love mean to you? How do you want to show up for yourself?',
        activity: 'Take 5 minutes for deep breathing or meditation'
      },
      {
        title: 'Celebrating Your Uniqueness',
        affirmation: 'I am unique, and my differences make me beautiful.',
        prompt: 'What makes you special? List three qualities you love about yourself.',
        activity: 'Look in the mirror and give yourself a genuine compliment'
      },
      {
        title: 'Embracing Imperfection',
        affirmation: 'I accept myself completely, flaws and all.',
        prompt: 'What "flaws" have you been too hard on yourself about? Can you reframe them with kindness?',
        activity: 'Write a forgiveness letter to yourself'
      },
      {
        title: 'Honoring Your Feelings',
        affirmation: 'My feelings are valid, and I allow myself to feel them fully.',
        prompt: 'How are you feeling today? What do your emotions need from you?',
        activity: 'Journal freely about your emotions for 10 minutes'
      },
      {
        title: 'Setting Boundaries',
        affirmation: 'I set healthy boundaries to protect my peace and energy.',
        prompt: 'Where in your life do you need stronger boundaries? What would that look like?',
        activity: 'Identify one boundary you\'ll implement this week'
      },
      {
        title: 'Trusting Your Journey',
        affirmation: 'I trust the timing of my life and honor my unique path.',
        prompt: 'What areas of your life require more patience and trust?',
        activity: 'Create a vision board or list of your future goals'
      },
      {
        title: 'Nurturing Your Body',
        affirmation: 'I love and respect my body for all it does for me.',
        prompt: 'What does your body need today? How can you show it appreciation?',
        activity: 'Do a form of movement you enjoy—dance, walk, stretch, or yoga'
      },
      {
        title: 'Speaking Kindly to Yourself',
        affirmation: 'I speak to myself with compassion and encouragement.',
        prompt: 'How do you talk to yourself when you make mistakes? Can you shift to a kinder tone?',
        activity: 'Replace one negative self-statement with a positive one'
      },
      {
        title: 'Recognizing Your Strength',
        affirmation: 'I am strong, resilient, and capable of overcoming challenges.',
        prompt: 'What challenge have you overcome? How did it make you stronger?',
        activity: 'Write down three obstacles you\'ve conquered'
      },
      {
        title: 'Prioritizing Your Needs',
        affirmation: 'My needs matter, and I give myself permission to prioritize them.',
        prompt: 'What do you need more of in your life? Less of?',
        activity: 'Do one thing today that\'s just for YOU'
      },
      {
        title: 'Releasing Comparison',
        affirmation: 'I release the need to compare myself to others.',
        prompt: 'When do you catch yourself comparing? How can you redirect that energy?',
        activity: 'Unfollow accounts that trigger comparison on social media'
      },
      {
        title: 'Embracing Your Power',
        affirmation: 'I am powerful beyond measure, and I own my strength.',
        prompt: 'In what areas of your life do you feel most powerful? Where can you reclaim your power?',
        activity: 'Stand in a power pose for 2 minutes'
      },
      {
        title: 'Cultivating Joy',
        affirmation: 'I deserve joy, and I create space for it in my life.',
        prompt: 'What brings you pure joy? How can you incorporate more of it daily?',
        activity: 'Do something that makes you laugh or smile today'
      },
      {
        title: 'Forgiving Yourself',
        affirmation: 'I forgive myself for past mistakes and embrace growth.',
        prompt: 'What do you need to forgive yourself for? Can you offer yourself grace?',
        activity: 'Write down what you forgive yourself for, then tear it up or burn it safely'
      },
      {
        title: 'Trusting Your Intuition',
        affirmation: 'I trust my inner voice and the wisdom it provides.',
        prompt: 'When was the last time you followed your intuition? What happened?',
        activity: 'Spend 5 minutes in quiet reflection, listening to your gut'
      },
      {
        title: 'Celebrating Small Wins',
        affirmation: 'I celebrate my progress, no matter how small.',
        prompt: 'What wins—big or small—have you achieved recently?',
        activity: 'Reward yourself for something you accomplished this week'
      },
      {
        title: 'Being Present',
        affirmation: 'I am fully present in this moment, right here, right now.',
        prompt: 'What distracts you from being present? How can you ground yourself today?',
        activity: 'Practice a 5-minute mindfulness exercise'
      },
      {
        title: 'Honoring Your Growth',
        affirmation: 'I am constantly evolving, and I honor my growth.',
        prompt: 'How have you grown in the past year? What lessons have you learned?',
        activity: 'Write a letter to your past self acknowledging how far you\'ve come'
      },
      {
        title: 'Choosing Yourself',
        affirmation: 'I choose myself, my happiness, and my peace every day.',
        prompt: 'Where in your life do you need to choose yourself more often?',
        activity: 'Say no to something that doesn\'t serve you'
      },
      {
        title: 'Radiating Confidence',
        affirmation: 'I am confident in who I am and what I bring to the world.',
        prompt: 'What would you do if you had unshakeable confidence?',
        activity: 'Dress in an outfit that makes you feel amazing'
      },
      {
        title: 'Releasing Guilt',
        affirmation: 'I release guilt and embrace self-compassion.',
        prompt: 'What guilt are you holding onto? Why? Can you let it go?',
        activity: 'Practice a self-compassion meditation'
      },
      {
        title: 'Valuing Your Time',
        affirmation: 'My time is valuable, and I use it intentionally.',
        prompt: 'How do you spend your time? Does it align with your values?',
        activity: 'Audit your schedule and remove one time-waster'
      },
      {
        title: 'Embracing Change',
        affirmation: 'I welcome change as an opportunity for growth.',
        prompt: 'What change are you resisting? What could happen if you embraced it?',
        activity: 'Take one small step toward a change you\'ve been avoiding'
      },
      {
        title: 'Believing in Yourself',
        affirmation: 'I believe in myself and my ability to achieve my dreams.',
        prompt: 'What dream have you been putting off? What\'s one step you can take today?',
        activity: 'Create an action plan for one of your goals'
      },
      {
        title: 'Embracing Rest',
        affirmation: 'Rest is productive, and I allow myself to recharge.',
        prompt: 'Do you give yourself permission to rest? Why or why not?',
        activity: 'Take a guilt-free break—nap, read, or simply do nothing'
      },
      {
        title: 'Owning Your Story',
        affirmation: 'My story is powerful, and I own every chapter of it.',
        prompt: 'What part of your story are you most proud of?',
        activity: 'Share your story with someone you trust'
      },
      {
        title: 'Attracting Abundance',
        affirmation: 'I am worthy of abundance in all areas of my life.',
        prompt: 'What abundance already exists in your life? Where do you want more?',
        activity: 'Create a gratitude jar and add three things you\'re grateful for'
      },
      {
        title: 'Speaking Your Truth',
        affirmation: 'I speak my truth with courage and authenticity.',
        prompt: 'When do you hold back from speaking your truth? Why?',
        activity: 'Have one honest conversation you\'ve been avoiding'
      },
      {
        title: 'Loving Unconditionally',
        affirmation: 'I love myself unconditionally, just as I am.',
        prompt: 'What does unconditional self-love look like for you?',
        activity: 'Write a love letter to yourself'
      },
      {
        title: 'Stepping Into Your Future',
        affirmation: 'I am ready to step boldly into my future with confidence and grace.',
        prompt: 'Reflect on your 30-day journey. What has changed? What will you carry forward?',
        activity: 'Set an intention for continued self-love beyond these 30 days'
      }
    ];

    days.forEach((day, index) => {
      addNewPage();

      // Background
      doc.setFillColor(255, 250, 250);
      doc.rect(0, 0, 6, 9, 'F');

      // Decorative header
      doc.setFillColor(255, 182, 193);
      doc.rect(0, 0, 6, 0.8, 'F');

      // Day number
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text(`Day ${index + 1}`, 3, 0.5, { align: 'center' });

      // Day title
      doc.setTextColor(214, 51, 132);
      doc.setFontSize(16);
      doc.text(day.title, 3, 1.2, { align: 'center' });

      doc.setTextColor(51, 51, 51);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');

      // Date field
      doc.text('Date: ________________', 0.5, 1.6);

      // Affirmation
      yPos = 2.1;
      doc.setFont('helvetica', 'bold');
      doc.text('Today\'s Affirmation:', 0.5, yPos);
      doc.setFont('helvetica', 'italic');
      yPos = addWrappedText(`"${day.affirmation}"`, 0.5, yPos + 0.2, 5, 0.18);

      // Gratitude section
      yPos += 0.4;
      doc.setFont('helvetica', 'bold');
      doc.text('Three Things I\'m Grateful For:', 0.5, yPos);
      doc.setFont('helvetica', 'normal');
      doc.text('1. _______________________________________________', 0.5, yPos + 0.3);
      doc.text('2. _______________________________________________', 0.5, yPos + 0.6);
      doc.text('3. _______________________________________________', 0.5, yPos + 0.9);

      // Reflection prompt
      yPos += 1.5;
      doc.setFont('helvetica', 'bold');
      doc.text('Reflection Prompt:', 0.5, yPos);
      doc.setFont('helvetica', 'italic');
      yPos = addWrappedText(day.prompt, 0.5, yPos + 0.2, 5, 0.18);

      // Lines for writing
      doc.setFont('helvetica', 'normal');
      yPos += 0.3;
      for (let i = 0; i < 6; i++) {
        doc.line(0.5, yPos + (i * 0.25), 5.5, yPos + (i * 0.25));
      }

      // Self-care activity
      yPos += 1.8;
      doc.setFont('helvetica', 'bold');
      doc.text('Today\'s Self-Care Activity:', 0.5, yPos);
      doc.setFont('helvetica', 'normal');
      yPos = addWrappedText(day.activity, 0.5, yPos + 0.2, 5, 0.18);

      // Checkbox
      yPos += 0.3;
      doc.rect(0.5, yPos - 0.12, 0.12, 0.12);
      doc.text('Completed!', 0.7, yPos);

      // Footer decoration
      doc.setDrawColor(255, 182, 193);
      doc.setLineWidth(0.01);
      doc.line(1.5, 8.5, 4.5, 8.5);
    });

    // ===== KDP PUBLISHING GUIDE =====
    addNewPage();
    doc.setFillColor(255, 250, 250);
    doc.rect(0, 0, 6, 9, 'F');

    doc.setTextColor(214, 51, 132);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('KDP Publishing Guide', 3, 0.8, { align: 'center' });

    doc.setTextColor(51, 51, 51);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    yPos = 1.3;
    const kdpGuide = [
      'STEP 1: Create Your KDP Account',
      '• Go to kdp.amazon.com and sign up',
      '• Complete your account information',
      '• Set up payment and tax information',
      '',
      'STEP 2: Create New Paperback',
      '• Click "+ Create" and select "Paperback"',
      '• Enter your book details',
      '',
      'STEP 3: Book Details',
      'Title: Self-Love Journal for Women',
      'Subtitle: 30 Days of Daily Affirmations, Guided',
      'Prompts, and Self-Care Exercises to Build',
      'Confidence and Inner Strength',
      '',
      'Categories:',
      '• Self-Help > Personal Transformation',
      '• Self-Help > Journal Writing',
      '',
      'Keywords (use all 7):',
      '1. self love journal for women',
      '2. daily affirmations journal',
      '3. self care journal',
      '4. confidence building journal',
      '5. gratitude and affirmation journal',
      '6. mindfulness journal for women',
      '7. positive affirmations workbook',
      '',
      'STEP 4: Book Content',
      '• Trim Size: 6" x 9"',
      '• Paper: White or Cream',
      '• Upload this PDF as your manuscript',
      '• Upload cover (design separately)',
      '',
      'STEP 5: Pricing',
      'Suggested retail price: $8.99 - $12.99',
      'Royalty: 60% (standard)',
      '',
      'STEP 6: Preview & Publish',
      '• Use online previewer to check formatting',
      '• Review all details carefully',
      '• Click "Publish Your Paperback Book"',
      '• Live within 72 hours!',
    ];

    kdpGuide.forEach(line => {
      if (yPos > 8.2) {
        addNewPage();
        doc.setFillColor(255, 250, 250);
        doc.rect(0, 0, 6, 9, 'F');
        yPos = 0.5;
      }

      if (line.startsWith('STEP') || line.includes(':') && !line.startsWith('•')) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('helvetica', 'normal');
      }

      if (line.startsWith('•')) {
        yPos = addWrappedText(line, 0.7, yPos, 4.8, 0.16);
      } else {
        yPos = addWrappedText(line, 0.5, yPos, 5, 0.16);
      }
      yPos += 0.2;
    });

    // ===== MARKETING TIPS PAGE =====
    addNewPage();
    doc.setFillColor(255, 250, 250);
    doc.rect(0, 0, 6, 9, 'F');

    doc.setTextColor(214, 51, 132);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Marketing Your Journal', 3, 0.8, { align: 'center' });

    doc.setTextColor(51, 51, 51);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    yPos = 1.3;
    const marketing = [
      'OPTIMIZE YOUR LISTING',
      '• Use all 7 keyword slots',
      '• Write compelling book description',
      '• Choose relevant categories',
      '• Professional cover is essential',
      '',
      'LAUNCH STRATEGY',
      '• Price competitively ($7.99-$9.99 to start)',
      '• Ask friends/family for honest reviews',
      '• Share on social media',
      '• Consider Amazon ads after 5+ reviews',
      '',
      'LONG-TERM GROWTH',
      '• Create a series (e.g., Self-Love Journal Vol. 2)',
      '• Seasonal editions (New Year, Summer, etc.)',
      '• Niche variations (for moms, teens, etc.)',
      '• Bundle with related journals',
      '',
      'SOCIAL MEDIA IDEAS',
      '• Share daily affirmations',
      '• Post journal prompts',
      '• Create reels showing journal pages',
      '• Use hashtags: #selflove #journaling',
      '',
      'SUCCESS TIPS',
      '• Be patient—sales build over time',
      '• Gather reviews organically',
      '• Update keywords based on performance',
      '• Analyze competitor listings',
      '• Keep creating quality content',
      '',
      'CONGRATULATIONS!',
      'You now have everything you need to',
      'publish your Self-Love Journal on Amazon KDP.',
      'Your journey to becoming a published',
      'author starts now!',
    ];

    marketing.forEach(line => {
      if (yPos > 8.2) {
        addNewPage();
        doc.setFillColor(255, 250, 250);
        doc.rect(0, 0, 6, 9, 'F');
        yPos = 0.5;
      }

      if (line === line.toUpperCase() && line.length > 0) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('helvetica', 'normal');
      }

      if (line.startsWith('•')) {
        yPos = addWrappedText(line, 0.7, yPos, 4.8, 0.16);
      } else {
        yPos = addWrappedText(line, 0.5, yPos, 5, 0.16);
      }
      yPos += 0.2;
    });

    // Generate PDF buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'));

    return new Response(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Self-Love-Journal-for-Women-KDP-Blueprint.pdf"',
      },
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate PDF' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
