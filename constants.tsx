import { Skill, Project, Experience } from './types';

export const SKILLS: Skill[] = [
  {
    title: 'Backend Engineering',
    description:
      'طراحی و توسعه سیستم‌های سروری پایدار و مقیاس‌پذیر با تمرکز بر امنیت، عملکرد و قابلیت نگهداری.',
    icon: 'dns',
    tags: [
      'Node.js',
      'PHP',
      'TypeScript',
      'ES6+',
      'MySQL',
      'MongoDB',
      'Redis',
      'RESTful APIs',
      'WebSocket',
      'Unit Testing',
      'Integration Testing',
      'AWS S3',
      'FFmpeg',
    ],
    span: 'md:col-span-2',
  },
  {
    title: 'Frontend & Mobile Engineering',
    description:
      'ساخت رابط‌های کاربری مدرن، واکنش‌گرا و تعاملی برای وب و موبایل با تجربه کاربری عالی.',
    icon: 'html',
    tags: [
      'React',
      'Next.js',
      'Flutter',
      'Dart',
      'Material UI',
      'Responsive Design',
      'State Management',
    ],
    span: 'md:col-span-2',
  },
  {
    title: 'DevOps & Cloud Infrastructure',
    description:
      'راه‌اندازی و مدیریت زیرساخت‌ها، خودکارسازی استقرار و مانیتورینگ سیستم‌ها با تمرکز بر پایداری و سرعت.',
    icon: 'cloud_sync',
    tags: [
      'Docker',
      'GitLab CI/CD',
      'GitLab Runner',
      'Linux',
      'Shell Scripting',
      'Sentry',
      'Monitoring & Logging',
      'Cloud Deployment',
    ],
    span: 'md:col-span-4',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'سیستم بازیابی بکاپ',
    englishTitle: 'Backup Restore System',
    description:
      'پیاده‌سازی سیستمی خودکار برای بازیابی و مدیریت بکاپ‌ها به‌صورت پایدار و مطمئن.',
    detailedDescription:
      'این پروژه امکان مدیریت و بازیابی بکاپ‌ها را به‌صورت خودکار و بدون خطای انسانی فراهم می‌کند. با استفاده از این سیستم، داده‌ها با امنیت و اطمینان بالا بازیابی می‌شوند و فرآیند مدیریت بکاپ‌ها ساده و قابل اعتماد شده است.',
    year: '1403',
    tags: ['AWS S3', 'Docker', 'Linux'],
    githubUrl: 'https://github.com/aliazmoodehvaldi/SampleBackupRestore',
  },
  {
    title: 'ابزار بروزرسانی خودکار پکیج‌های npm',
    englishTitle: 'npm Package Updater',
    description:
      'ابزاری تعاملی برای بروزرسانی هوشمندانه و سریع وابستگی‌های npm.',
    detailedDescription:
      'این ابزار به توسعه‌دهندگان کمک می‌کند وابستگی‌های پروژه را به‌صورت امن و بهینه بروزرسانی کنند. با استفاده از آن، مدیریت وابستگی‌ها ساده‌تر و خطاهای ناشی از نسخه‌های قدیمی کاهش یافته و بهره‌وری تیم افزایش می‌یابد.',
    year: '1403',
    tags: ['Bash', 'Node.js', 'npm', 'Automation'],
    githubUrl: 'https://github.com/aliazmoodehvaldi/auto-npm-upgrade',
  },
  {
    title: 'سیستم بکاپ‌گیری خودکار ابری',
    englishTitle: 'Automated Cloud Backup System',
    description:
      'راهکاری خودکار برای تهیه و مدیریت بکاپ‌های ابری با تمرکز بر پایداری و سهولت استفاده.',
    detailedDescription:
      'این سیستم امکان بکاپ‌گیری منظم و امن از داده‌ها را فراهم می‌کند و مدیریت آن‌ها را ساده و قابل اعتماد می‌سازد. کاربران می‌توانند بدون نگرانی از دست رفتن اطلاعات، فرآیندهای بکاپ را به‌طور خودکار انجام دهند و از امنیت داده‌ها اطمینان حاصل کنند.',
    year: '1403',
    tags: ['AWS S3', 'Docker', 'Linux', 'Backup Management'],
    githubUrl: 'https://github.com/aliazmoodehvaldi/SampleBackupHandler',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    title: 'توسعه‌دهنده بک اند',
    company: 'استارتاپ دوره ساز',
    period: '1402 - اکنون',
    isCurrent: true,
    description: [
      'پیاده‌سازی کامل پایپ‌لاین‌های CI/CD و بهینه‌سازی زمان Deployment',
      'توسعه زیرساخت‌های کنترل و مدیریت دسترسی کاربران برای افزایش امنیت و انعطاف‌پذیری',
      'طراحی و توسعه سیستم ساخت وبسایت شخصی‌سازی شده برای هر کاربر با قابلیت ویرایش ظاهری صفحات',
      'راه‌اندازی سیستم گیمیفیکیشن برای افزایش تعامل و مشارکت کاربران',
    ],
  },
  {
    title: 'توسعه‌دهنده بک اند',
    company: 'استارتاپ ویدپروتکت',
    period: '1401 - اکنون',
    isCurrent: true,
    description: [
      'طراحی و پیاده‌سازی هسته پلتفرم میزبانی ویدیو و افزایش امنیت آن در برابر دانلود غیرمجاز',
      'توسعه و بهینه‌سازی سیستم‌های مانیتورینگ و لاگینگ برای افزایش پایداری و عملکرد',
      'توسعه و پیاده‌سازی سیستم تشخیص رفتارهای مشکوک با گزارش‌دهی فوری و بلادرنگ',
      'طراحی و توسعه یک پلاگین وردپرس برای نمایش درس‌ها در سایت‌های وردپرسی',
      'پیاده‌سازی کامل پایپ‌لاین‌های CI/CD و بهینه‌سازی زمان استقرار برنامه‌ها',
      'همکاری با تیم برای توسعه ویژگی‌های جدید و رفع باگ‌ها به صورت مؤثر',
      'تدوین مستندات داخلی و عمومی برای راهنمای کاربران و تیم توسعه',
    ],
  },
  {
    title: 'توسعه‌دهنده فلاتر',
    company: 'استارتاپ دوره‌ساز',
    period: '1402 - 1404',
    description: [
      'طراحی و توسعه اپلیکیشن فلاتر "دوره‌ساز" برای نمایش دوره‌های کاربران',
      'پیاده‌سازی دانلود خودکار دوره‌ها برای دسترسی سریع و به‌روز',
      'افزودن قابلیت استفاده آفلاین از دوره‌ها برای راحتی کاربران',
      'توسعه برنامه برای چندین پلتفرم شامل لینوکس، مک، iOS، اندروید، وب و ویندوز',
    ],
  },
];
