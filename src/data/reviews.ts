/*
export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  tourId?: string;
  tourTitle?: string;
  avatar?: string;
}

export const reviews: Review[] = [
  {
    id: 'rev-1',
    name: 'Sarah & Mark Jenkins',
    location: 'Melbourne, Australia',
    rating: 5,
    date: 'February 2026',
    comment: 'The Oslob Whale Shark and Kawasan Canyoneering combo was easily the best day of our 2-week Philippines trip! Our driver Kuya Jun was punctual, safe, and made sure we beat the morning crowds. The canyon guides took amazing GoPro photos of us jumping. Worth every single penny!',
    tourId: 'oslob-whale-shark-kawasan-canyoneering',
    tourTitle: 'Oslob Whale Shark & Kawasan Canyoneering Combo'
  },
  {
    id: 'rev-2',
    name: 'Kenji Takahashi',
    location: 'Tokyo, Japan',
    rating: 5,
    date: 'January 2026',
    comment: 'Very professional private tour service. The van was modern, cool, and extremely clean. Seeing the Chocolate Hills and holding a tarsier ticket in Bohol was a dream come true. The buffet lunch on the Loboc River cruise was delicious with great local music.',
    tourId: 'bohol-countryside-tour',
    tourTitle: 'Bohol Countryside Tour'
  },
  {
    id: 'rev-3',
    name: 'Chloe & Antoine Dupont',
    location: 'Paris, France',
    rating: 5,
    date: 'March 2026',
    comment: 'Swimming through the sardine run in Moalboal felt like being inside a BBC nature documentary! Millions of silver fish parting around us, plus three huge sea turtles calmly eating sea grass. Top notch communication via WhatsApp before and during our tour.',
    tourId: 'moalboal-sardine-run-turtle-snorkeling',
    tourTitle: 'Moalboal Sardine Run & Sea Turtle Snorkeling'
  },
  {
    id: 'rev-4',
    name: 'Patricia Lim',
    location: 'Quezon City, Philippines',
    rating: 5,
    date: 'December 2025',
    comment: 'Booked the 3D2N Twin Island package for my family of 6. Having all van transfers, fast ferry tickets, and activity passes pre-arranged saved us so much stress. The kids had a blast canyoneering and our parents loved Simala and Bohol. Salamat kaayo!',
    tourId: '3d2n-cebu-bohol-twin-island-tour',
    tourTitle: '3D2N Cebu & Bohol Twin Island Grand Vacation'
  },
  {
    id: 'rev-5',
    name: 'David Van Der Berg',
    location: 'Amsterdam, Netherlands',
    rating: 5,
    date: 'November 2025',
    comment: 'Tumalog Falls looked like something straight out of Avatar! The misty curtain was so majestic. The early 4 AM pickup was tough, but completely worth it because we were in the first batch of boats for the whale sharks. Highly recommended team!',
    tourId: 'oslob-whale-shark-tumalog-falls',
    tourTitle: 'Oslob Whale Shark Swimming & Tumalog Falls'
  }
]
*/

// Gene - Dec, 24, 2026: replaced placeholder reviews with real Facebook, Google, and guest testimonials from the WP backup
export type ReviewSource = 'Facebook' | 'Google' | 'Guest Comment'

export interface Review {
  id: string
  name: string
  location: string
  source: ReviewSource
  role?: string
  rating: number
  date: string
  comment: string
  tourId?: string
  tourTitle?: string
  avatar?: string
}

export const reviews: Review[] = [
  {
    id: 'guest-autessa',
    name: 'Autessa Cabaral',
    location: 'Guest Testimonial',
    source: 'Guest Comment',
    role: 'PNP',
    rating: 5,
    date: 'September 2016',
    comment: 'The best tour provider, I guarantee! Had the most exciting, hassle-free weekend. Thanks to ELY Cebu Bohol Adventure! Will definitely recommend you to all my friends.',
    avatar: '/images/testimonials/autessa.jpg'
  },
  {
    id: 'guest-cinderly',
    name: 'Cinderly Susana',
    location: 'Guest Testimonial',
    source: 'Guest Comment',
    role: 'Digitizer',
    rating: 5,
    date: 'December 2016',
    comment: "Thank you Cebu Bohol Adventures, especially to Sir Ely and Ma'am Rose for arranging an awesome vacation for our group, and for the exciting and hassle-free trip to Cebu and Bohol. Looking forward to more trips with you guys!",
    avatar: '/images/testimonials/cinderly.jpg'
  },
  {
    id: 'google-alma',
    name: 'Alma Gines',
    location: 'Google Review',
    source: 'Google',
    rating: 5,
    date: 'May 2018',
    comment: 'Our trip to Cebu and Bohol had been enjoyable and stress free, thanks to Cebu Bohol Adventure. I initially booked only for Bohol tour, then decided to also avail of their Cebu half day tour with less than 12 hours notice. They were prompt in responding and was able to accommodate my last minute booking. I was impressed by the service provided by Cebu Bohol Adventure. Highly recommended.',
    tourId: 'bohol-countryside-tour',
    // Gene - Dec, 25, 2026: match current GTP code prefix
    // tourTitle: 'TP06 - Bohol Countryside Day Tour'
    tourTitle: 'GTP06 - Bohol Countryside Day Tour'
  },
  {
    id: 'fb-gracey',
    name: 'Gracey Roque',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'February 2018',
    comment: "We loved every minute of our Cebu trip. Everything was already taken care of by our drivers assigned each day. We'd like to commend our drivers, Kuya Jun, Kuya James, and Kuya Jeff for your excellent service. Our Cebu-Bohol getaway is one of the best trips, and Cebu Bohol Adventure made it even better."
  },
  {
    id: 'fb-kyle',
    name: 'Kyle Lawrence',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'May 2017',
    comment: 'We used Rose and her company based on reviews that we read and we were not disappointed! Everything was extremely well coordinated and we were kept well informed right up until we were picked up. We had an extremely comfortable vehicle and our driver was very nice! Would definitely recommend!'
  },
  {
    id: 'fb-rosemarie',
    name: 'Rosemarie Waddington',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'August 2018',
    comment: 'Cebu Bohol Adventure was efficient and really well informed in advising on the best place to go with children and anything about the tour. I would call that above 5 stars. Will definitely use Cebu Bohol Adventure for my next travel again and would highly recommend.'
  },
  {
    id: 'fb-ayee',
    name: 'Ayee Sha',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'March 2018',
    comment: "I just had a great weekend with Cebu Bohol Adventure! Had fun swimming with the whale sharks in Oslob and sunbathing on the white sands of Sumilon Island! All made possible by Ma'am Rose and company. See you in our next adventure!",
    tourId: 'oslob-whale-shark-tumalog-falls',
    // Gene - Dec, 25, 2026: match current GTP code prefix
    // tourTitle: 'TP01 - Oslob Whale Shark Watching + Tumalog Falls + Sumilon Island Sandbar'
    tourTitle: 'GTP01 - Oslob Whale Shark Watching + Tumalog Falls + Sumilon Island Sandbar'
  },
  {
    id: 'fb-amir',
    name: 'Amir Komal',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'August 2018',
    comment: "Everything went good from the day of our arrival up to our departure. Philippines is so beautiful. Thanks to Cebu Bohol Adventure, you guys made my kids happy. If it weren't for you, we definitely wouldn't know what to do. Thank you so much."
  },
  {
    id: 'fb-dei',
    name: 'DEi Gelacio Rollon',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'November 2017',
    comment: 'We want to thank Cebu Bohol Adventure for offering us the best yet affordable prices for the tours and activities. I think 3D2N in Cebu and Bohol is not enough, and we had a superb experience. Highly recommended!',
    tourId: '3d2n-cebu-bohol-twin-island-tour',
    tourTitle: '3D2N Cebu & Bohol Twin Island Grand Vacation'
  },
  // Gene - Dec, 25, 2026: remove site owner's own review from guest testimonials
  // {
  //   id: 'google-generay',
  //   name: 'Gene Ray Medel',
  //   location: 'Google Review',
  //   source: 'Google',
  //   rating: 5,
  //   date: 'March 2018',
  //   comment: 'Tour operator that will make your adventure hassle free and enjoyable. Coolest drivers who took our pictures and toured with us.'
  // },
  {
    id: 'fb-marcus',
    name: 'Marcus Rentino',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'April 2017',
    comment: 'They offered us the best yet very affordable prices for all our tours and activities. Also I would like to commend Ms. Rose who is really approachable to deal with our queries and our van service Kuya Rey for the safe and sound transfers. Thank you so much Cebu Bohol Adventures for this memorable experience. Until next time.'
  },
  {
    id: 'fb-arlynn',
    name: 'Arlynn Catherine Parangalan',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'March 2017',
    comment: 'We want to thank Cebu Bohol Adventure especially Ms. Rose. It was a very smooth transaction, patiently answering all my inquiries and our tour. We had the best tour driver/guide Kuya Perry! Highly recommended! Hanggang sa muli.'
  },
  {
    id: 'fb-abegail',
    name: 'Abegail Torela',
    location: 'Facebook Review',
    source: 'Facebook',
    rating: 5,
    date: 'August 2018',
    comment: 'The best tour agency! Very accommodating and highly recommended. Their tour specialist, Rose, is very nice and kind. Thanks everyone!'
  },
  {
    id: 'fb-derik',
    name: 'Derik Kim',
    location: 'Facebook Review (Korea)',
    source: 'Facebook',
    rating: 5,
    date: 'December 2016',
    comment: '세부살며 모처럼 생긴휴무에 세부보홀 어드벤쳐투어를 이용하여 다녀온 가와산캐녀닝! 정말 대만족! 깔끔하고 편안한 차량과 투어일정도 마음에들고 무엇보다 가와산 협곡의 웅장함과 아름다운 자연에 동화 될수있는 추억을 갖게 되어 감사합니다.',
    tourId: 'kawasan-falls-canyoneering',
    // Gene - Dec, 25, 2026: match current GTP code prefix
    // tourTitle: 'TP07 - Badian Canyoneering + Kawasan Falls Day Tour'
    tourTitle: 'GTP07 - Badian Canyoneering + Kawasan Falls Day Tour'
  }
]
