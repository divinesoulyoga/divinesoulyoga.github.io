// Data layer: the content pages, rebuilt from the client's live site (divinesoulyoga.nl), in their own words with
// spelling and grammar tidied. Photographs are the client's own, from the same pages.
import type { ContentPage } from "@/types/pages";
import { privacySections } from "./privacy";

const EMAIL = "info@divinesoulyoga.nl";
const PHONE = "+31 6 40106426";
const BOOK = "https://www.eversports.nl/widget/w/9_MEIP";

const P = (src: string, alt: string) => ({ src: `/images/pages/${src}.webp`, alt });

export const contentPages: ContentPage[] = [
  {
    slug: "about",
    label: "About",
    title: "About Divine Soul Yoga: an oasis of love, peace and harmony",
    description:
      "Divine Soul Yoga began in the foothills of the Himalayas. Founded by Dr. Deepak Mittal, it teaches authentic yoga, meditation and healing in Amsterdam and Hollandsche Rading.",
    hero: {
      heading: { t: "An oasis of love,", em: "peace and harmony" },
      lead: "Divine Soul Yoga began in the foothills of the Himalayas. Today it teaches in Amsterdam and in a forest farmhouse near Utrecht.",
      image: P("about/studio-hall", "The Amsterdam studio with mats and cushions laid out"),
    },
    blocks: [
      {
        type: "story",
        heading: { t: "A new world", em: "of love" },
        paras: [
          "Our beloved master, Dr. Deepak Mittal, has curated a holistic, life-changing wellness practice. At Divine Soul Yoga the ancient science of life and its treasures are shared through soul-enriching meditation retreats in the lap of nature.",
          "Authentic yoga is taught by well-qualified teachers, alongside the goodness of Ayurveda, laughter therapy and restorative healing practices.",
          "The programme is beginner-friendly: even first-timers can experience deep meditation and awaken the divine power that already lives within each of us. Its practical techniques help you activate the chakras, find inner peace and stay in a state of lasting bliss.",
        ],
        image: P("about/founder", "Dr. Deepak Mittal, hands together in greeting"),
      },
      {
        type: "story",
        heading: { t: "Our", em: "mission" },
        flip: true,
        paras: [
          "Dr. Mittal measures success in holistic, happy and healthy living. Once he saw this, he began his search for inner happiness: he spent time with great spiritual teachers in India to learn meditation, studied spiritual books, spent time in nature, and found the place where he felt truly happy and successful.",
          "His mission is to share this knowledge through Divine Soul Yoga. He has faced many hardships himself and knows the challenges people meet, at home and at work. He practises what he teaches: with daily habits of meditation, practical techniques and reading, he has made the art of happy living part of his own life.",
          "Every workshop grows from that experience. His wish is that, with his guidance, everyone can handle their stress, face life's challenges like a warrior, come out victorious and live well.",
          "Dr. Mittal believes divine love is the only gateway to eternal union with God; it is the foundation of the meditation programme. His vision is a global family of Divine Soul Yogis.",
        ],
        image: P("about/entrance", "The entrance of the Amsterdam studio with the Indian and Dutch flags"),
      },
      {
        type: "points",
        heading: { t: "What the practice", em: "brings together" },
        items: [
          { title: "Meditation", text: "Daily meditation that connects you with your inner self, followed by discourses drawn from experience." },
          { title: "Authentic yoga", text: "Asana and pranayama taught by qualified teachers, from first steps to advanced practice." },
          { title: "Healing", text: "Restorative healing, Ayurveda and laughter therapy alongside the practice." },
          { title: "Beginners welcome", text: "Every programme is made so first-timers can join and feel at home." },
        ],
      },
      {
        type: "points",
        heading: { t: "Teacher", em: "training" },
        lead: "The International Institute of Yogic Studies (IIYS) Amsterdam works with Divine Soul Yoga and the Swayambhu Adi Yoga Foundation in Rishikesh, India.",
        items: [
          { title: "200-hour programme", text: "A comprehensive yoga teacher training, certified by Yoga Alliance, USA." },
          { title: "Authentic and practical", text: "The authentic wisdom of Indian yoga, together with how to bring it into everyday life." },
        ],
      },
      {
        type: "gallery",
        heading: { t: "The", em: "studio" },
        images: [
          P("about/studio-mats", "Mats and meditation cushions in rows"),
          P("about/studio-corner", "A quiet corner of the studio with plants"),
          P("amsterdam/studio", "The bright studio hall"),
        ],
      },
      {
        type: "cta",
        heading: { t: "Come and", em: "practise with us" },
        text: "Join a class in Amsterdam or a retreat at the farmhouse in Hollandsche Rading.",
        action: { label: "See the retreat dates", href: "/retreats" },
      },
    ],
  },

  {
    slug: "team",
    label: "Team",
    title: "Our teachers: Dr. Deepak Mittal and Dr. Amit Khanna | Divine Soul Yoga",
    description: "Meet the founder of Divine Soul Yoga, Dr. Deepak Mittal, and yoga therapist and physiotherapist Dr. Amit Khanna.",
    hero: {
      heading: { t: "Guides to", em: "inner peace" },
      lead: "Whether you are a beginner or an experienced yogi, our teachers guide you with care and attention.",
      image: P("media/m0", "Dr. Deepak Mittal talking with retreat guests"),
    },
    blocks: [
      {
        type: "people",
        heading: { t: "Meet the", em: "teachers" },
        items: [
          {
            name: "Dr. Deepak Mittal",
            role: "Founder, Divine Soul Yoga",
            image: P("about/founder", "Dr. Deepak Mittal"),
            paras: [
              "Dr. Deepak Mittal is a first-generation entrepreneur, philanthropist and visionary, and Managing Director of International Tractors Limited. The son of a government insurance officer from Hoshiarpur in Punjab, he co-founded the company from nothing; under the brand name Solis it now has a presence in more than 120 countries, including every EU nation.",
              "After great success in his career, he realised that success and contentment are two different things: even with name, fame and comfort, a person is not necessarily happy. He began a search for inner happiness, learning meditation from great spiritual teachers in India, studying spiritual books and spending time in nature.",
              "His mission is to share that knowledge through Divine Soul Yoga. All his workshops are based on his own practice, so that everyone can handle stress, meet life's challenges like a warrior and live well.",
            ],
          },
          {
            name: "Dr. Amit Khanna",
            role: "Yoga therapist and physiotherapist",
            image: P("team/amit-khanna", "Dr. Amit Khanna speaking at the Rijksmuseum"),
            paras: [
              "Dr. Amit Khanna is a physiotherapist, yoga expert and therapist with more than 15 years of experience teaching, training and practising yoga and physiotherapy. For years he promoted India's culture as a representative of the Government of India.",
              "He holds an MBA and a four-and-a-half-year Bachelor's degree in Physiotherapy from Sri Ramachandra Medical College and Research Institute, Chennai. He then turned to yoga therapy, completing a two-year Post Graduate Diploma in Yoga Therapy on a fellowship from the Ministry of AYUSH, with training at the National Institute of Mental Health and Neurosciences and at Swami Vivekananda Yoga Anusandhana Samsthan, both in Bangalore.",
              "The turning point came when he met Dr. Deepak Mittal, became his disciple and joined his mission in the Netherlands.",
            ],
          },
        ],
      },
      {
        type: "cta",
        heading: { t: "Work one to one", em: "with Dr. Khanna" },
        text: "Personal yoga therapy for pain, stress and tension, with a plan made for you.",
        action: { label: "About yoga therapy", href: "/yoga-therapy" },
      },
    ],
  },

  {
    slug: "yoga-therapy",
    label: "Yoga therapy",
    title: "Private yoga therapy with Dr. Amit Khanna | Divine Soul Yoga",
    description:
      "One-to-one therapeutic yoga for all levels: breathing, relief from pain, stress and tension, and personal lifestyle and dietary advice.",
    hero: {
      heading: { t: "Personal", em: "yoga therapy" },
      lead: "Integrate body and mind, for a wellbeing that goes beyond the physical.",
      image: P("amsterdam/sitting", "A student sitting in meditation in the studio"),
    },
    blocks: [
      {
        type: "points",
        heading: { t: "What you'll", em: "get" },
        items: [
          { title: "One-to-one session", text: "Yoga therapy for all levels that improves your breathing and brings relief from pain, stress and tension." },
          { title: "Health assessment", text: "A thorough look at your history and health before the work begins." },
          { title: "Lifestyle advice", text: "Personal lifestyle and dietary advice to carry the practice into your day." },
          { title: "A plan for you", text: "For a specific therapy plan, or when you are working with an injury or disorder." },
        ],
      },
      {
        type: "story",
        heading: { t: "Meet your", em: "therapist" },
        paras: [
          "Dr. Amit Khanna is a physiotherapist, yoga expert and therapist with more than 16 years of experience in yoga and physiotherapy. He has spread India's culture around the world and now focuses on cultural life in the Netherlands.",
          "Sessions take place at the studio in Amsterdam, at a time arranged with you.",
        ],
        image: P("team/amit-khanna", "Dr. Amit Khanna"),
      },
      {
        type: "cta",
        heading: { t: "Book a", em: "session" },
        text: `Write to ${EMAIL} or call ${PHONE} to arrange your first session.`,
        action: { label: "Email to book", href: `mailto:${EMAIL}?subject=Yoga%20therapy%20session` },
      },
    ],
  },

  {
    slug: "healing",
    label: "Healing",
    title: "Reiki, frequency treatment, massage and personal coaching | Divine Soul Yoga",
    description:
      "Healing treatments at the Divine Soul Yoga studio with Sandra van Donkersgoed: Reiki, frequency treatment, relaxing massage and personal training.",
    hero: {
      heading: { t: "Healing", em: "treatments" },
      lead: "Reiki, frequency treatment, massage and personal coaching at the studio, with Sandra van Donkersgoed of Spirit & Sports.",
      image: P("healing/sandra-yoga", "Sandra van Donkersgoed in a yoga pose"),
    },
    blocks: [
      {
        type: "story",
        heading: { t: "Reiki", em: "treatment" },
        paras: [
          "Reiki is a Japanese form of energetic bodywork: rei means universal energy, ki the life force. During a treatment you lie on a massage table, fully clothed, in silence with soft music. Most people feel warmth where the hands rest; some feel cold, tingling or a gentle current. Everyone experiences it differently, and that is fine.",
          "A treatment takes about an hour, and its effect can continue for a few days. Drink plenty of water afterwards and keep the day quiet if you can. Reiki is a complement to regular medicine, never a replacement for it.",
        ],
      },
      {
        type: "story",
        heading: { t: "Frequency", em: "treatment" },
        flip: true,
        paras: [
          "Everything is energy and vibrates at a certain frequency, including the cells of the body. Stress, emotions, pollution, diet and overload can change those frequencies. With the Healy device, your body is analysed for the frequencies it needs, in the studio or remotely, and the programmes that suit you are applied.",
          "There are programmes for relaxation and stress reduction, for balancing the chakras and meridians, and for support with learning and attention. Drink extra water afterwards and rest if you feel the need. This is a complement to regular care, not a substitute for it.",
        ],
      },
      {
        type: "points",
        heading: { t: "Massage and", em: "coaching" },
        items: [
          { title: "Relaxing massage", text: "General relaxation that eases muscle pain and supports your immune system." },
          { title: "Personal training", text: "Personal attention at a time that suits you, with good technique and advice for a fitter body; outdoors, in the studio or online." },
          { title: "Nutrition and lifestyle", text: "Training, nutrition and relaxation together, the three things that help you feel well." },
        ],
      },
      {
        type: "story",
        heading: { t: "About", em: "Sandra" },
        paras: [
          "Sandra had an active life when yoga came her way about ten years ago; it gave her relaxation, clarity and peace of mind. Trained as a lawyer, she worked in law, communication, marketing and events before following her wish to help people through movement.",
          "She practised Kundalini yoga, then power yoga, Vinyasa, Ashtanga and Yin. Since 2014 she has worked with energy therapy, became a Reiki Master in November 2019, and now also offers frequency therapy. She teaches in and around Amsterdam as a personal trainer and (children's) yoga teacher. Her symbol is the butterfly: transformation, lightness and joy.",
        ],
        image: P("healing/sandra", "Sandra van Donkersgoed"),
      },
      {
        type: "facts",
        heading: { t: "Book a", em: "treatment" },
        groups: [
          {
            title: "Sandra van Donkersgoed, Spirit & Sports",
            rows: [
              { label: "Phone", value: "+31 6 55 69 66 75", href: "tel:+31655696675" },
              { label: "Email", value: "info@spiritandsports.com", href: "mailto:info@spiritandsports.com" },
              { label: "Healing session", value: "€25" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "amsterdam",
    label: "Amsterdam studio",
    title: "Yoga and meditation classes in Amsterdam | Divine Soul Yoga",
    description:
      "Daily yoga and meditation at the Divine Soul Yoga studio on Bernissestraat 12B, near Amsterdam RAI and Europaplein: times, prices and memberships.",
    hero: {
      heading: { t: "The Amsterdam", em: "studio" },
      lead: "Daily yoga and meditation near Amsterdam RAI and Europaplein, in a calm and welcoming space.",
      image: P("amsterdam/studio", "The Amsterdam studio"),
    },
    blocks: [
      {
        type: "story",
        heading: { t: "A divine place", em: "in the city" },
        paras: [
          "Our studio is close to Europaplein and Amsterdam RAI station: the place to join daily yoga and meditation sessions or one of our workshops. Experienced teachers guide you through techniques and practices that improve your physical and mental wellbeing.",
          "The space is peaceful and welcoming, ideal to relax and focus on your practice. Join a session or a workshop and discover what yoga and meditation can do, in the heart of Amsterdam.",
        ],
        image: P("amsterdam/class-flow", "A class practising in the studio"),
      },
      {
        type: "facts",
        heading: { t: "Times and", em: "prices" },
        groups: [
          {
            title: "Class times",
            rows: [
              { label: "Morning class", value: "07:00–08:30" },
              { label: "Evening class", value: "18:00–19:30" },
              { label: "Weekend workshop", value: "07:30–11:30" },
              { label: "Yoga therapy", value: "On request" },
            ],
          },
          {
            title: "Prices",
            rows: [
              { label: "Single class", value: "from €10" },
              { label: "7 classes, valid 45 days", value: "€20" },
              { label: "30 classes, valid 3 months", value: "€59" },
              { label: "Healing session", value: "€25" },
            ],
          },
          {
            title: "Address",
            rows: [
              { label: "Studio", value: "Bernissestraat 12B, 1079 ZW Amsterdam", href: "https://www.openstreetmap.org/search?query=Bernissestraat%2012B%20Amsterdam" },
              { label: "Nearest station", value: "Amsterdam RAI" },
              { label: "Parking", value: "Public parking nearby, about €4.50 an hour" },
            ],
          },
        ],
      },
      {
        type: "gallery",
        heading: { t: "Life at", em: "the studio" },
        images: [
          P("amsterdam/group", "A group at the studio after class"),
          P("amsterdam/sitting", "Sitting in meditation"),
          P("media/m7", "A class in the studio"),
        ],
      },
      {
        type: "cta",
        heading: { t: "Book your", em: "first class" },
        text: "See the live schedule and book a class or a membership.",
        action: { label: "See the live schedule", href: BOOK },
      },
    ],
  },

  {
    slug: "eternal-youth",
    label: "Eternal Youth Program",
    title: "Eternal Youth Program: meditation and healing | Divine Soul Yoga",
    description:
      "A holistic programme of meditation, yoga, laughter therapy and healing that renews body and mind from deep within.",
    hero: {
      heading: { t: "The Eternal", em: "Youth Program" },
      lead: "You are only as old as you feel. A holistic programme of meditation and healing that renews you from within.",
      image: P("media/m11", "Retreat guests laughing together on the lawn"),
    },
    blocks: [
      {
        type: "story",
        heading: { t: "Youth is", em: "blissful enthusiasm" },
        paras: [
          "Eternal Youth by Divine Soul Yoga is a holistic meditation and healing programme that brings together ancient wisdom and modern understanding, followed by meditation, yoga, laughter therapy and crystal healing.",
          "Whatever your age, you can reach lifelong goals, help your community and embrace life with enthusiasm. The key is youthful energy: the programme helps you stay young at heart, so that every day becomes a blessing.",
          "It approaches ageing as a whole, purifying mind and body from deep within through your inner spiritual intelligence, releasing old, dense energy and lifting the physical, mental, emotional and spiritual self.",
        ],
        image: P("media/m7", "A class practising together in the hall"),
      },
      {
        type: "points",
        heading: { t: "What the programme", em: "includes" },
        items: [
          { title: "Bliss love meditation", text: "A meditation that fills you with love and compassion, for yourself and for others." },
          { title: "Divine healing", text: "Ancient and modern healing techniques together, so you can become a self-healer." },
          { title: "Laughter yoga", text: "Hasyayoga: playful movement that brings spontaneous laughter and brings out the child in you." },
          { title: "Yoga asana", text: "From simple to advanced postures that keep you flexible, calm and clear, to practise at home too." },
        ],
      },
      {
        type: "cta",
        heading: { t: "Join a", em: "programme" },
        text: "Ask us about the next Eternal Youth Program.",
        action: { label: "Email us", href: `mailto:${EMAIL}?subject=Eternal%20Youth%20Program` },
      },
    ],
  },

  {
    slug: "kriya-yoga",
    label: "Kriya Yoga retreats",
    title: "Satcitananda Kriya Yoga retreats abroad | Divine Soul Yoga",
    description:
      "Satcitananda Kriya Yoga retreats with Divine Soul Yoga in Australia and the Czech Republic: meditation, asana, divine healing and laughter therapy.",
    hero: {
      heading: { t: "Satcitananda", em: "Kriya Yoga" },
      lead: "Retreats abroad, in Australia and the Czech Republic, in the lineage of the Kriya Yoga masters.",
      image: P("media/m12", "A Divine Soul Yoga group at a retreat abroad"),
    },
    blocks: [
      {
        type: "story",
        heading: { t: "A path of", em: "self-realisation" },
        paras: [
          "Kriya Yoga is a complete system of meditation, breathing and spiritual discipline that awakens the inner energy and leads to deep peace, joy and harmony. It helps us discover our true nature and our highest potential.",
          "Satcitananda Kriya Yoga works with the subtle energies of the body, balancing and harmonising them, and awakens the dormant energy at the base of the spine. It asks for discipline, dedication and a sincere commitment to inner growth, and it is passed on through the relationship of guru and student.",
        ],
        image: P("kriya/dr-mittal", "Dr. Deepak Mittal"),
      },
      {
        type: "gallery",
        heading: { t: "The lineage of", em: "the masters" },
        images: [
          P("kriya/babaji", "Mahavatar Babaji"),
          P("kriya/lahiri", "Lahiri Mahasaya"),
          P("kriya/yukteswar", "Sri Yukteswar"),
          P("kriya/yogananda", "Paramahansa Yogananda"),
          P("kriya/master", "A master of the Kriya Yoga lineage"),
        ],
      },
      {
        type: "points",
        heading: { t: "The", em: "programme" },
        items: [
          { title: "Kriya Yoga meditation", text: "The meditation handed down through generations of masters in the yoga tradition." },
          { title: "Yoga asana", text: "Postures that rejuvenate, bring flexibility and calm, from simple to advanced." },
          { title: "Divine healing", text: "Three days of healing sessions: learn the techniques and become a self-healer." },
          { title: "Laughter therapy", text: "Hasyayoga, the playful practice of laughing for no reason at all." },
        ],
      },
      {
        type: "cta",
        heading: { t: "Ask about the", em: "next retreat" },
        text: "Dates abroad are announced by email.",
        action: { label: "Email us", href: `mailto:${EMAIL}?subject=Kriya%20Yoga%20retreat` },
      },
    ],
  },

  {
    slug: "past-retreats",
    label: "Past retreats",
    title: "Past retreats and guest stories | Divine Soul Yoga",
    description: "Retreats in Maastricht, Loosdrecht, Hollandsche Rading and India, and what guests say about them.",
    hero: {
      heading: { t: "Past", em: "retreats" },
      lead: "From Maastricht and Loosdrecht to the farmhouse in Hollandsche Rading and India.",
      image: P("media/m11", "A retreat group celebrating together outdoors"),
    },
    blocks: [
      {
        type: "points",
        heading: { t: "Where we", em: "have been" },
        items: [
          { title: "4 Days Rejuvenating Bliss Meditation Retreat, Maastricht", text: "Bliss meditation: a powerful way to commune with the divine within yourself." },
          { title: "4 Days Rejuvenating Bliss Meditation Retreat, Loosdrecht", text: "Thirty minutes from Amsterdam, four days of meditation, yoga and healing." },
          { title: "7 Days India Retreat", text: "Seven days in the middle of nature: the start of an authentic journey." },
          { title: "Re-Treat yourself weekend", text: "Learn the yogic way to reconnect, recharge, rethink and recover." },
        ],
      },
      {
        type: "quotes",
        heading: { t: "What guests", em: "say" },
        items: [
          { name: "Edmay", text: "The workshop was a present to myself. The two days were fantastic, everything was well taken care of, and Dr. Deepak Mittal is a beautiful soul. I will definitely come to the follow-up session." },
          { name: "M.M.", text: "For me it was the first introduction to deep meditation, and to the fact that I can determine my own inner happiness. In this hectic life it helps you stay close to yourself. A very special experience." },
          { name: "J.A. Mulder", text: "It brought a lot of calm and a clean energy in the head, and much more patience and understanding for others and my family. I recommend it to everyone with a busy life." },
          { name: "Roland", text: "A wonderful, easily reached place. It was my first introduction to yoga and meditation; after the warm-up and relaxation I felt ready, and the meditation gave me a very good feeling." },
          { name: "Palmyra", text: "After my diagnosis I had lost trust in my body. During my retreat in Maastricht I met myself again, out of my head and back in my body and heart. I left with confidence and still feel it. Thank you, Dr. Mittal and team." },
          { name: "Carina", text: "A rich and interesting programme every day, with the best of the Netherlands and India together. Lovely people, lots of laughter and meaningful conversations. I would recommend it to anyone who wants a weekend for themselves." },
        ],
      },
      {
        type: "gallery",
        heading: { t: "Moments from", em: "the retreats" },
        images: [
          P("media/m2", "Guests practising yoga on the lawn"),
          P("media/m4", "A shared meal outdoors"),
          P("media/m8", "Guests together at a retreat"),
          P("media/m9", "A guest making art at a retreat"),
          P("media/m10", "Morning yoga in the garden"),
          P("media/m6", "A class in a sunny hall"),
        ],
      },
      {
        type: "cta",
        heading: { t: "Your", em: "retreat" },
        text: "Every upcoming date, with nights and daily practice included.",
        action: { label: "See all retreat dates", href: "/retreats" },
      },
    ],
  },

  {
    slug: "faq",
    label: "FAQ",
    title: "Frequently asked questions | Divine Soul Yoga",
    description: "Where the studio is, parking, and whether beginners can join: answers to common questions about Divine Soul Yoga.",
    hero: {
      heading: { t: "Questions", em: "and answers" },
      lead: "The things people most often ask before their first class or retreat.",
      image: P("about/studio-mats", "Mats and cushions ready in the studio"),
    },
    blocks: [
      {
        type: "faq",
        heading: { t: "Frequently", em: "asked" },
        items: [
          { q: "Where is the studio, and how do I get there?", a: "The studio is in Amsterdam Zuid, at Bernissestraat 12B, 1079 ZW. The closest station is Amsterdam RAI." },
          { q: "Is there parking near the studio?", a: "Yes, there are public parking spaces near the studio, at about €4.50 an hour." },
          { q: "Where are the retreats held?", a: "In a thatched farmhouse at Vuursche Dreef 48, Hollandsche Rading, in the forest near Utrecht. Parking is included for retreat guests." },
          { q: "I am a beginner. Can I join?", a: "Everyone is welcome. The holistic approach combines relaxation with a gentle level of exercise, and you practise as far as your body allows, so beginners can follow along easily." },
          { q: "Do I need a PCR or antigen test?", a: "No, no test is needed to visit the studio." },
          { q: "What is included in a retreat?", a: "The nights and the daily practice. 3 Days of Bliss also includes breakfast throughout and a cooking session; lunch and dinner are not included, and alcohol is not allowed." },
        ],
      },
      {
        type: "cta",
        heading: { t: "Still have", em: "a question?" },
        text: `Write to ${EMAIL} and we will get back to you.`,
        action: { label: "Contact us", href: "/contact" },
      },
    ],
  },

  {
    slug: "press",
    label: "Press",
    title: "Press and media | Divine Soul Yoga",
    description: "Press coverage and releases about Divine Soul Yoga, and photographs for the media.",
    hero: {
      heading: { t: "Press", em: "and media" },
      lead: `For interviews with our founder, Dr. Deepak Mittal, write to ${EMAIL}.`,
      image: P("media/m0", "Dr. Deepak Mittal with participants"),
    },
    blocks: [
      {
        type: "links",
        heading: { t: "In the", em: "press" },
        items: [
          {
            title: "Retreat review: did I find the promised bliss after three days?",
            text: "Rock Your World reviews a Divine Soul Yoga retreat.",
            href: "https://rockyourworld.co/blogs/retreats/retreat-review-vond-ik-na-drie-dagen-de-vooraf-beloofde-bliss",
          },
          {
            title: "New Indian yoga school Divine Soul Yoga opens its first location in the Netherlands",
            text: "Amsterdam, March 2021: the studio on Bernissestraat opens its doors. Covered in Het Parool.",
            href: "/images/pages/press/parool.webp",
            image: P("press/parool", "Het Parool article about Divine Soul Yoga"),
          },
          {
            title: "Eternal Youth Program by Divine Soul Yoga",
            text: "The press release on the Eternal Youth meditation and healing programme.",
            href: "https://drimble.nl/persberichten/80541712/doorbraak-divine-soul-yoga-verlenging-van-telomeerlengte-in-cellen-gaat-veroudering-tegen.html",
            image: P("press/persberichten", "The Eternal Youth press release"),
          },
          {
            title: "Press release",
            text: "Divine Soul Yoga's official press release.",
            href: "/images/pages/press/release.webp",
            image: P("press/release", "The Divine Soul Yoga press release"),
          },
        ],
      },
      {
        type: "gallery",
        heading: { t: "Photographs", em: "for the media" },
        images: [
          P("media/m0", "Dr. Deepak Mittal personally talking with participants"),
          P("media/m1", "A class at the studio"),
          P("media/m3", "Guests together around a table"),
          P("media/m5", "Guests in conversation"),
          P("media/m12", "A group at a retreat in Germany"),
          P("media/m13", "Guests resting at a retreat in Germany"),
        ],
      },
    ],
  },

  {
    slug: "contact",
    label: "Contact",
    title: "Contact Divine Soul Yoga: Amsterdam, Hollandsche Rading and India",
    description:
      "Contact Divine Soul Yoga: the retreat centre in Hollandsche Rading, the studio in Amsterdam and the headquarters in India. Opening hours, email and phone.",
    hero: {
      heading: { t: "Get in", em: "touch" },
      lead: "Questions about a class, a retreat or a treatment: we are happy to help.",
      image: P("centre/r1", "The thatched farmhouse in Hollandsche Rading"),
    },
    blocks: [
      {
        type: "facts",
        heading: { t: "Where to", em: "find us" },
        groups: [
          {
            title: "European headquarters and retreat centre",
            rows: [
              { label: "Address", value: "Vuursche Dreef 48, 3739 KV Hollandsche Rading", href: "/getting-here" },
              { label: "Phone", value: PHONE, href: "tel:+31640106426" },
              { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            ],
          },
          {
            title: "Amsterdam studio",
            rows: [
              { label: "Address", value: "Bernissestraat 12B, 1079 ZW Amsterdam", href: "https://www.openstreetmap.org/search?query=Bernissestraat%2012B%20Amsterdam" },
              { label: "Station", value: "Amsterdam RAI" },
            ],
          },
          {
            title: "Opening hours",
            rows: [
              { label: "Sessions, Mon to Fri", value: "07:00–12:30" },
              { label: "Sessions, Sat and Sun", value: "07:30–14:30" },
              { label: "Office, Mon to Fri", value: "09:00–17:30" },
            ],
          },
          {
            title: "India headquarters",
            rows: [
              { label: "Address", value: "Citrus County Firdaus, Tharoli, Punjab, India 146110" },
              { label: "Phone", value: "+91 91154 92919", href: "tel:+919115492919" },
            ],
          },
        ],
      },
      {
        type: "gallery",
        heading: { t: "The retreat", em: "centre" },
        images: [
          P("centre/r18", "The long dining table in the farmhouse"),
          P("centre/r19", "The terrace and lawn"),
          P("centre/r31", "A guest room"),
          P("centre/r35", "The garden"),
          P("centre/r43", "The garden house among the trees"),
          P("centre/r48", "Garden chairs under the trees"),
        ],
      },
      {
        type: "cta",
        heading: { t: "Open a Divine Soul", em: "Yoga studio" },
        text: "We are looking for enthusiastic, like-minded people to grow with and help others in their community find balance, health and happiness.",
        action: { label: "Ask about a franchise", href: `mailto:${EMAIL}?subject=Franchise%20inquiry` },
      },
    ],
  },

  {
    slug: "privacy",
    label: "Privacy",
    title: "Privacy notice | Divine Soul Yoga",
    description: "How Solis Naturals B.V. (Divine Soul Yoga) collects, uses and protects your personal information.",
    hero: {
      heading: { t: "Privacy", em: "notice" },
      lead: "How we collect, use and protect your personal information.",
      image: P("about/studio-corner", "A quiet corner of the studio"),
    },
    blocks: [{ type: "legal", sections: privacySections }],
  },
];
