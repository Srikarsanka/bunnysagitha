// =============================================================================
// Selected Work Project Data
// Each entry powers the Work grid, data-driven category filter, hover preview,
// and fullscreen Video Modal.
// =============================================================================

export type VideoSourceType = 'mp4' | 'youtube' | 'vimeo';

export interface WorkProject {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  role: string;
  thumbnail: string;
  /** Optional muted loop MP4 loaded lazily on first desktop hover. */
  previewUrl?: string;
  videoUrl: string;
  videoType: VideoSourceType;
  /** When true, card appears under its own category filter but is omitted from "All". */
  excludeFromAll?: boolean;
}

export const WORK_PROJECTS: readonly WorkProject[] = [
  {
    id: 'panja-title-card',
    title: 'Panja Title Card',
    client: '3D Title Sequence',
    category: '3D Animation',
    year: '2026',
    role: '3D Modeling, Animation',
    thumbnail: 'https://i.ytimg.com/vi/L-gtdua3oMc/maxresdefault.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795721257/panja_urj37w.mp4',
    videoUrl: 'https://youtu.be/L-gtdua3oMc?si=TYNHZDVSpF0l5oHh',
    videoType: 'youtube',
  },
  {
    id: 'panja-trailer-4k',
    title: 'Panja Trailer 4K',
    client: 'Theatrical Cut',
    category: 'Trailer Cuts',
    year: '2026',
    role: 'Trailer Edit, Rhythm, Sound',
    thumbnail: 'https://i.ytimg.com/vi/j8vjyYCk6Ko/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=j8vjyYCk6Ko',
    videoType: 'youtube',
  },
  {
    id: 'jailer-edit',
    title: 'Jailer',
    client: 'Tiger Ka Hukum — Concept Edit',
    category: 'Edits',
    year: '2026',
    role: 'Rhythm Edit, Sound Sync',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795889587/Tiger_Ka_Hukum_-_JAILER_2____Jailer2Film__nelsondilipkumar__rajinikanth__jailer2___bunnysangitha_MP4_gakkns.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/Tiger_Ka_Hukum_-_JAILER_2____Jailer2Film__nelsondilipkumar__rajinikanth__jailer2___bunnysangitha_MP4_gakkns.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/Tiger_Ka_Hukum_-_JAILER_2____Jailer2Film__nelsondilipkumar__rajinikanth__jailer2___bunnysangitha_MP4_gakkns.mp4',
    videoType: 'mp4',
    excludeFromAll: true,
  },
  {
    id: 'bku-edit',
    title: 'BKU Edit',
    client: 'Kundanapu Bomma — Concept Edit',
    category: 'Edits',
    year: '2026',
    role: 'Beat Sync, Color, Edit',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795889587/BKU_KUNDANAPU_BOMMA_A_little_magic_with_eye_s____bku__bethlehemkudumbaunit_MP4_hcsjin.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/BKU_KUNDANAPU_BOMMA_A_little_magic_with_eye_s____bku__bethlehemkudumbaunit_MP4_hcsjin.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/BKU_KUNDANAPU_BOMMA_A_little_magic_with_eye_s____bku__bethlehemkudumbaunit_MP4_hcsjin.mp4',
    videoType: 'mp4',
    excludeFromAll: true,
  },
  {
    id: 'dude-edit',
    title: 'Dude',
    client: 'Dude Nation — Concept Edit',
    category: 'Edits',
    year: '2026',
    role: 'Kinetic Edit, Sound Sync',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795889587/Hyy_DUDE_NATION____dude___dudemovie___prs__prs01___tamilnadu_MP4_qt6xa1.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/Hyy_DUDE_NATION____dude___dudemovie___prs__prs01___tamilnadu_MP4_qt6xa1.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/Hyy_DUDE_NATION____dude___dudemovie___prs__prs01___tamilnadu_MP4_qt6xa1.mp4',
    videoType: 'mp4',
    excludeFromAll: true,
  },
  {
    id: 'dc-edit',
    title: 'DC',
    client: 'The One — Concept Edit',
    category: 'Edits',
    year: '2026',
    role: 'Rhythm Edit, Color, Sound',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795890226/THE_ONE_-_DC_Watch_DC_full_movie_in_Dolby_Vision_on_sunnxt_dc_dcmovies_bunnysangitha_brxi8m.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795890226/THE_ONE_-_DC_Watch_DC_full_movie_in_Dolby_Vision_on_sunnxt_dc_dcmovies_bunnysangitha_brxi8m.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795890226/THE_ONE_-_DC_Watch_DC_full_movie_in_Dolby_Vision_on_sunnxt_dc_dcmovies_bunnysangitha_brxi8m.mp4',
    videoType: 'mp4',
    excludeFromAll: true,
  },
  {
    id: 'the-fly-man',
    title: 'The FLY Man',
    client: '3D Character Concept',
    category: '3D Animation',
    year: '2026',
    role: '3D Modeling, Animation',
    thumbnail: 'https://i.ytimg.com/vi/50-Q2UttFMM/maxresdefault.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795721780/New_Project_88_C7C8018_yqxkgr.mp4',
    videoUrl: 'https://www.youtube.com/watch?v=50-Q2UttFMM',
    videoType: 'youtube',
  },
  {
    id: 'chiruta-teaser',
    title: 'Chiruta Teaser',
    client: 'Teaser Cut',
    category: 'Trailer Cuts',
    year: '2026',
    role: 'Teaser Edit, Pacing, Color',
    thumbnail: 'https://i.ytimg.com/vi/AIBXB2oCzYU/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=AIBXB2oCzYU',
    videoType: 'youtube',
  },
  {
    id: 'emo-emo-idi-promo',
    title: 'Emo Emo Idi — Birthday Promo',
    client: 'Sithara Entertainments',
    category: 'Promo Cuts',
    year: '2026',
    role: 'Promo Edit',
    thumbnail: 'https://i.ytimg.com/vi/DJmWAAgOyLI/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/DJmWAAgOyLI?si=qNoe7289ohYEnR4r',
    videoType: 'youtube',
    excludeFromAll: true,
  },
  {
    id: 'vibe-check-aadarsha-kutumbam',
    title: 'Vibe Check — Aadarsha Kutumbam',
    client: 'Haarika & Hassine Creations',
    category: 'Promo Cuts',
    year: '2026',
    role: 'Promo Edit, Rhythm',
    thumbnail: 'https://i.ytimg.com/vi/uukdSaocemI/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/uukdSaocemI?si=BEAO7AtCvLnn47aw',
    videoType: 'youtube',
    excludeFromAll: true,
  },
  {
    id: 'aadarsha-kutumbam-interview-promo',
    title: 'Aadarsha Kutumbam — Interview Promo',
    client: 'Haarika & Hassine Creations',
    category: 'Promo Cuts',
    year: '2026',
    role: 'Promo Edit, Pacing',
    thumbnail: 'https://i.ytimg.com/vi/Pw2XsGT6cN4/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/Pw2XsGT6cN4?si=21puB09R96Iw1yFB',
    videoType: 'youtube',
    excludeFromAll: true,
  },
  {
    id: 'chennai-love-story-friends-promo',
    title: 'Chennai Love Story — Friends Chit-Chat',
    client: 'Mass Movie Makers',
    category: 'Promo Cuts',
    year: '2026',
    role: 'Promo Edit, Rhythm',
    thumbnail: 'https://i.ytimg.com/vi/je6uiFSZ8oU/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/je6uiFSZ8oU?si=1ob-bD7mJBtwxm7s',
    videoType: 'youtube',
    excludeFromAll: true,
  },
  {
    id: 'wapl-brand',
    title: 'WAPL',
    client: "Andhra Women's Cricket — Campaign",
    category: 'Brands',
    year: '2026',
    role: 'Brand Edit, Promo Cut',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795891053/The_WAPL_stars_are_stepping_into_the_spotlight___Get_ready_for_a_larger-than-life_battle_as_the_best_of_Andhra_women_s_cricket_come_together_for_WAPL_202_ki6b4m.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795891053/The_WAPL_stars_are_stepping_into_the_spotlight___Get_ready_for_a_larger-than-life_battle_as_the_best_of_Andhra_women_s_cricket_come_together_for_WAPL_202_ki6b4m.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795891053/The_WAPL_stars_are_stepping_into_the_spotlight___Get_ready_for_a_larger-than-life_battle_as_the_best_of_Andhra_women_s_cricket_come_together_for_WAPL_202_ki6b4m.mp4',
    videoType: 'mp4',
    excludeFromAll: true,
  },
  {
    id: 'sundog-brand',
    title: 'Sundog',
    client: 'Celestial Phenomenon — Brand Feature',
    category: 'Brands',
    year: '2026',
    role: 'Visual Storytelling, Edit',
    thumbnail:
      'https://res.cloudinary.com/djha4r2ys/video/upload/so_auto,f_jpg,q_auto/v1795891028/A_sundog_is_a_rare_celestial_phenomenon_where_brilliant_spots_of_light_appear_beside_the_sun_cr_tbfrrw.jpg',
    previewUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795891484/New_Project_FA69421_uvffrf.mp4',
    videoUrl:
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795891028/A_sundog_is_a_rare_celestial_phenomenon_where_brilliant_spots_of_light_appear_beside_the_sun_cr_tbfrrw.mp4',
    videoType: 'mp4',
  },
];
