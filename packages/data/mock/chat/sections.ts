import { ChatSection } from '@nexus/types'

export const MOCK_CHAT_SECTIONS: ChatSection[] = [
  {
    id: 'section-rtl-test',
    index: 0,
    createdAt: new Date(Date.now() - 3600000 * 24),
    summary: 'RTL & Arabic Interface Testing',
    contextType: 'general',
    tags: ['Arabic', 'RTL', 'UI'],
    messages: [
      {
        id: 'ar-1',
        role: 'user',
        content:
          'يا هلا يا نيكسوس، كنت عاوز أعرف هل التصميم الجديد بيدعم اللغة العربية كويس؟ وهل اتجاه الكلام مظبوط من اليمين للشمال؟',
        timestamp: new Date(),
        status: 'read',
      },
      {
        id: 'ar-2',
        role: 'assistant',
        content:
          'أهلاً بك يا عمر! بكل تأكيد، النظام الآن يدعم اللغة العربية بشكل كامل وتلقائي. كما ترى، يتم محاذاة النص جهة اليمين، والفقاعات تظهر بشكل منظم مع الاسم والمقاييس في الأعلى. هل هناك أي شيء آخر تود اختباره في الواجهة الجديدة؟',
        timestamp: new Date(Date.now() + 60000),
        replyCount: 2,
        highlights: [
          {
            text: 'اللغة العربية بشكل كامل',
            startIndex: 42,
            endIndex: 65,
            targetMessageId: 'ask-ar-1',
          },
        ],
        metadata: {
          reliability: { fact: 100, analysis: 95, speculation: 0, search: 10 },
          tokens: 156,
        },
      },
      {
        id: 'ar-3',
        role: 'user',
        content:
          'تمام جداً، التنسيق طالع ممتاز. جرب تبعتلي رسالة طويلة جداً بالعربي عشان أشوف خاصية "see more" بتشتغل إزاي مع الكلام العربي.',
        timestamp: new Date(Date.now() + 120000),
        status: 'delivered',
      },
      {
        id: 'ar-4',
        role: 'assistant',
        content:
          'بالطبع، إليك نص طويل باللغة العربية لاختبار ميزة القراءة المزيد: \n\nفي عالم الذكاء الاصطناعي المتطور، تلعب الواجهات الرسومية دوراً محورياً في تسهيل التفاعل بين الإنسان والآلة. نحن في نيكسوس نسعى دائماً لتقديم تجربة مستخدم فريدة تجمع بين البساطة والقوة. التصميم الذي تراه الآن هو نتاج بحث مطول في علم الألوان وتوزيع العناصر البصرية. الهدف هو تقليل التشتت البصري مع الحفاظ على كافة الأدوات والبيانات في متناول يدك. لاحظ كيف أن المرفقات تظهر الآن أسفل الرسالة بشكل أنيق، وكيف أن المقاييس التقنية تظهر في الأعلى لتعطيك لمحة سريعة عن دقة الإجابة دون أن تزاحم محتوى الرسالة نفسه. إن دعمنا للغات ذات التوجيه من اليمين إلى اليسار (RTL) ليس مجرد ترجمة، بل هو إعادة هندسة كاملة للواجهة لتناسب طبيعة هذه اللغات وثقافتها البصرية. نأمل أن تنال هذه التحديثات إعجابك وتساهم في زيادة إنتاجيتك أثناء العمل على مشاريعك الطموحة.\n\nهذا النص تم تكراره لضمان تجاوز الطول المسموح به:\n\nفي عالم الذكاء الاصطناعي المتطور، تلعب الواجهات الرسومية دوراً محورياً في تسهيل التفاعل بين الإنسان والآلة. نحن في نيكسوس نسعى دائماً لتقديم تجربة مستخدم فريدة تجمع بين البساطة والقوة. التصميم الذي تراه الآن هو نتاج بحث مطول في علم الألوان وتوزيع العناصر البصرية. الهدف هو تقليل التشتت البصري مع الحفاظ على كافة الأدوات والبيانات في متناول يدك. لاحظ كيف أن المرفقات تظهر الآن أسفل الرسالة بشكل أنيق، وكيف أن المقاييس التقنية تظهر في الأعلى لتعطيك لمحة سريعة عن دقة الإجابة دون أن تزاحم محتوى الرسالة نفسه.',
        timestamp: new Date(Date.now() + 180000),
        replyCount: 5,
        highlights: [
          {
            text: 'إعادة هندسة كاملة للواجهة',
            startIndex: 485,
            endIndex: 510,
            targetMessageId: 'ask-ar-2',
          },
          {
            text: 'زيادة إنتاجيتك',
            startIndex: 585,
            endIndex: 599,
            targetMessageId: 'ask-ar-3',
          },
        ],
        metadata: {
          reliability: { fact: 90, analysis: 98, speculation: 15, search: 5 },
          tokens: 840,
        },
      },
    ],
  },
  {
    id: 'section-media-assets',
    index: 1,
    createdAt: new Date(Date.now() - 3600000 * 2),
    summary: 'Media & Attachments Testing',
    contextType: 'development',
    tags: ['Media', 'Attachments', 'UI'],
    messages: [
      {
        id: 'm-asset-1',
        role: 'user',
        content:
          'I am sending some files for the new dashboard project. Please review them.',
        timestamp: new Date(),
        status: 'read',
        replyCount: 3,
        highlights: [
          {
            text: 'new dashboard project',
            startIndex: 36,
            endIndex: 57,
            targetMessageId: 'ask-1',
          },
        ],
        attachments: [
          { id: 'u-f1', type: 'file', name: 'UI_Feedback.pdf' },
          {
            id: 'u-i1',
            type: 'image',
            name: 'Whiteboard Sketch',
            preview:
              'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800',
          },
        ],
      },
      {
        id: 'm-asset-2',
        role: 'assistant',
        content:
          'I have analyzed the documents and the sketch. Here is a summary of the technical requirements along with some design inspiration I found for you.',
        timestamp: new Date(Date.now() + 300000),
        metadata: {
          reliability: { fact: 85, analysis: 95, speculation: 5, search: 30 },
          tokens: 320,
        },
        highlights: [
          {
            text: 'technical requirements',
            startIndex: 69,
            endIndex: 91,
            targetMessageId: 'ask-2',
          },
        ],
        attachments: [
          {
            id: 'a-i1',
            type: 'image',
            name: 'Design Ref 1',
            preview:
              'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400',
          },
          {
            id: 'a-i2',
            type: 'image',
            name: 'Design Ref 2',
            preview:
              'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400',
          },
          { id: 'a-f1', type: 'file', name: 'Revised_Plan.xlsx' },
          {
            id: 'a-l1',
            type: 'link',
            name: 'Figma Tooling',
            payload: 'https://figma.com/nexus',
          },
        ],
      },
      {
        id: 'm-asset-3',
        role: 'user',
        content:
          'Great, can you also show me how a long English post looks with mixed content?',
        timestamp: new Date(Date.now() + 600000),
        status: 'sent',
      },
      {
        id: 'm-asset-4',
        role: 'assistant',
        content:
          'Certainly! This is a long-form response designed to trigger the truncation behavior in our new ChatBubble component. We aim for a production-grade UI that feels fluid and responsive. Our engineering philosophy dictates that we should avoid unnecessary complexity while maintaining maximum functionality. This specific message contains enough characters to exceed our 600-character threshold. \n\nBehind the scenes, the "See more" logic handles the slicing of the content string effectively. When clicked, it expands to reveal the full context without any jarring animations, prioritizing a clean and modern user experience. We have also unified our positioning logic for attachments, ensuring they always sit at the bottom-right of the message stack, regardless of the bubble size. This consistency is key to building an interface that users can trust and navigate instinctively. Let me know if you would like me to adjust any of these visual parameters further to suit your vision.',
        timestamp: new Date(Date.now() + 720000),
        metadata: {
          reliability: { fact: 95, analysis: 85, speculation: 10, search: 0 },
          tokens: 512,
        },
      },
    ],
    askMessages: [],
  },
  {
    id: 'section-conversation-patterns',
    index: 2,
    createdAt: new Date(Date.now() - 3600000),
    summary: 'Human-like conversation patterns and grouped bubbles',
    contextType: 'general',
    tags: ['Grouping', 'Conversation', 'UX'],
    messages: [
      {
        id: 'cluster-u-1',
        role: 'user',
        content:
          'بص يا نيكسوس، هنا بجرب إني أبعت أكتر من رسالة ورا بعض من غير ما أستنى الرد.',
        timestamp: new Date(Date.now() - 3600000 + 600000),
        status: 'sent',
      },
      {
        id: 'cluster-u-2',
        role: 'user',
        content:
          'دي رسالة تانية في نفس الthread المفروض تتحط تحت الأولى من غير avatar.',
        timestamp: new Date(Date.now() - 3600000 + 610000),
        status: 'sent',
      },
      {
        id: 'cluster-u-3',
        role: 'user',
        content:
          'وثالث رسالة بردو، عشان نتأكد إن الgrouping شغال لو في 3 فقاعات ورا بعض.',
        timestamp: new Date(Date.now() - 3600000 + 620000),
        status: 'sent',
      },
      {
        id: 'cluster-a-1',
        role: 'assistant',
        content:
          'تمام، شوفت الرسائل ورا بعض. أول رد مني هنا هيكون بavatar ومتر ومتريكس كاملة.',
        timestamp: new Date(Date.now() - 3600000 + 640000),
        metadata: {
          reliability: { fact: 80, analysis: 90, speculation: 10, search: 15 },
          tokens: 120,
          writingMode: 'full',
        },
      },
      {
        id: 'cluster-a-2',
        role: 'assistant',
        content:
          'والرسالة دي تانية ورا الأولى من نفس الـassistant، المفروض تبقى في نفس المجموعة من غير avatar جديد.',
        timestamp: new Date(Date.now() - 3600000 + 650000),
        metadata: {
          reliability: { fact: 85, analysis: 92, speculation: 5, search: 10 },
          tokens: 98,
          writingMode: 'full',
        },
      },
    ],
  },
  {
    id: 'section-surfaces-and-blocks',
    index: 3,
    createdAt: new Date(),
    summary: 'Different chat surfaces: text, attachments, and structured blocks',
    contextType: 'development',
    tags: ['Blocks', 'Flashcard', 'Research', 'Attachments'],
    messages: [
      {
        id: 'surface-1',
        role: 'user',
        content:
          'عاوز مثال كامل يوضح كل أنواع الـ surfaces اللي الشات يقدر يعرضها.',
        timestamp: new Date(Date.now() - 300000),
        status: 'read',
      },
      {
        id: 'surface-2',
        role: 'assistant',
        content:
          'هعرضلك دلوقتي أمثلة لرسائل فيها text عادي، flashcard، research summary، وattachments بأنواع مختلفة.',
        timestamp: new Date(Date.now() - 240000),
        metadata: {
          reliability: { fact: 90, analysis: 95, speculation: 5, search: 25 },
          tokens: 210,
          writingMode: 'chunked',
        },
      },
      {
        id: 'surface-3',
        role: 'assistant',
        content: '',
        timestamp: new Date(Date.now() - 220000),
        blocks: [
          {
            id: 'block-flashcard-1',
            type: 'labs',
            displayMode: 'card',
            data: {
              experimentId: 'flashcard-1',
              name: 'Flashcard: Design Tokens vs Utility Classes',
              result: {
                question:
                  'What is the difference between Design Tokens and Utility Classes?',
                answer:
                  'Design tokens are the single source of truth for design decisions (colors, spacing, typography) shared across platforms. Utility classes are implementation-level shortcuts (like Tailwind classes) that consume those tokens to build the UI.',
              },
            },
          },
          {
            id: 'block-research-1',
            type: 'link',
            displayMode: 'card',
            data: {
              title: 'Research Snapshot: Modern Chat UX Patterns',
              url: 'https://example.com/research/chat-ux',
              summary:
                'A short research-style card summarizing patterns like grouped bubbles, side actions, and attachment-driven flows.',
            },
          },
          {
            id: 'block-code-1',
            type: 'code',
            displayMode: 'inline',
            data: {
              language: 'tsx',
              code:
                'const isFirstInGroup = !prevMsg || prevMsg.role !== msg.role',
            },
          },
        ],
        attachments: [
          {
            id: 'surf-img-1',
            type: 'image',
            name: 'Hero Concept',
            preview:
              'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&q=80&w=800',
          },
          {
            id: 'surf-file-1',
            type: 'file',
            name: 'chat-surfaces-spec.pdf',
          },
          {
            id: 'surf-link-1',
            type: 'link',
            name: 'Design System Repo',
            payload: 'https://github.com/nexus/design-system',
          },
          {
            id: 'surf-workflow-1',
            type: 'workflow',
            name: 'Refine Chat Experience',
          },
        ],
        metadata: {
          reliability: { fact: 92, analysis: 96, speculation: 8, search: 35 },
          tokens: 420,
          writingMode: 'full',
        },
      },
    ],
    askMessages: [
      {
        id: 'surface-ask-1',
        role: 'assistant',
        content:
          'ASK Thread: Collecting more examples to turn this into a reusable “Chat Surfaces” blueprint.',
        timestamp: new Date(Date.now() - 200000),
        metadata: {
          reliability: { fact: 70, analysis: 90, speculation: 30, search: 50 },
          tokens: 150,
          writingMode: 'streaming',
        },
      },
    ],
  },
]

