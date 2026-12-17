/**
 * Client-side UI translation module.
 *
 * Only translates interface copy marked with `data-i18n="key"` attributes.
 * Blog post content & other auto-generated page titles are left untouched.
 */

export type Lang = 'zh' | 'en' | 'es'

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' }
]

type Dict = Record<string, string>

export const translations: Record<Lang, Dict> = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.about': 'About',
    'nav.search': 'Search',
    'nav.menu': 'Menu',
    'nav.language': 'Language',
    'nav.theme': 'Switch theme',
    'theme.system': 'Using system theme',
    'theme.dark': 'Dark theme',
    'theme.light': 'Light theme',
    'about.toc': 'Contents',
    // Home
    'home.title': 'Coderdiao · AI Infrastructure and Efficient LLM Inference',
    'home.affiliation': 'Yuanpei College, Peking University',
    'home.bio': 'I’m a computer science undergraduate pursuing a second degree in logic.',
    'home.research':
      'My main interest is AI infrastructure, especially efficient inference for LLMs.',
    'home.research.more':
      'I’m also interested in how language models intersect with formal verification and programming languages.',
    'home.notes': 'Selected course notes',
    'home.notes.language': 'In Chinese',
    'home.notes.ics-lab1-datalab': 'Data Lab',
    'home.notes.ics-lab1-datalab.detail': 'Bit manipulation and number representation',
    'home.notes.a-01': 'Sorting algorithms',
    'home.notes.a-01.detail': 'Implementation and complexity',
    'home.allPosts': 'All posts',
    // Skills
    'skill.familiar': 'Familiar',
    'skill.exploring': 'Exploring',
    'skill.beginner': 'Beginner',
    // Counter
    'counter.pageViews': 'Views:',
    'counter.siteViews': 'Site Views:',
    'counter.siteUV': 'Visitors:',
    'counter.comments': 'comments',
    // Footer
    'footer.policy': 'Site Policy',
    'footer.powered': 'theme powered',
    // About
    'about.title': 'About',
    'about.contact': 'Contact information',
    'about.education': 'Education',
    'about.tech': 'Tech stack',
    'about.research': 'Research interests',
    'about.intro1':
      'I’m Coderdiao, a computer science undergraduate at Yuanpei College, Peking University.',
    'about.education.cs': 'Computer Science and Technology (B.S.)',
    'about.education.cs.detail': 'Yuanpei College, Peking University, Beijing, China',
    'about.education.logic': 'Logic (B.Phil., second degree)',
    'about.education.logic.detail': 'Department of Philosophy, Peking University, Beijing, China',
    'about.education.school': 'The High School Affiliated to Renmin University of China',
    'about.education.school.detail': 'Beijing, China',
    'about.education.present': 'Present',
    'about.motto': 'Motto: Be the change you wish to see in the world.',
    'about.contact.addressVal': 'No. 5 Yiheyuan Rd., Haidian District, Beijing, China',
    'about.research.line':
      'I’m interested in AI infrastructure, particularly efficient inference for large language models (LLMs).',
    'about.research.more':
      'My studies in computer science and logic have also drawn me to the connections between LLMs, formal verification, and programming languages.'
  },
  zh: {
    // Header
    'nav.home': '首页',
    'nav.blog': '博客',
    'nav.about': '关于',
    'nav.search': '搜索',
    'nav.menu': '菜单',
    'nav.language': '语言',
    'nav.theme': '切换主题',
    'theme.system': '主题跟随系统',
    'theme.dark': '深色模式',
    'theme.light': '浅色模式',
    'about.toc': '目录',
    // Home
    'home.title': 'Coderdiao · AI 基础设施与大语言模型高效推理',
    'home.affiliation': '北京大学元培学院',
    'home.bio': '我是计算机科学与技术专业本科生，同时修读逻辑学双学位。',
    'home.research': '我主要关注 AI 基础设施，尤其是如何提高大语言模型的推理效率。',
    'home.research.more': '我也对大语言模型与形式化验证、编程语言的交叉问题感兴趣。',
    'home.notes': '精选课程笔记',
    'home.notes.language': '',
    'home.notes.ics-lab1-datalab': 'Data Lab',
    'home.notes.ics-lab1-datalab.detail': '位运算与数值表示',
    'home.notes.a-01': '排序算法',
    'home.notes.a-01.detail': '实现与复杂度分析',
    'home.allPosts': '全部文章',
    // Skills
    'skill.familiar': '熟练',
    'skill.exploring': '学习中',
    'skill.beginner': '入门',
    // Counter
    'counter.pageViews': '浏览量：',
    'counter.siteViews': '站点访问量：',
    'counter.siteUV': '访客数：',
    'counter.comments': '条评论',
    // Footer
    'footer.policy': '网站条款',
    'footer.powered': '主题驱动',
    // About
    'about.title': '关于',
    'about.contact': '联系方式',
    'about.education': '教育经历',
    'about.tech': '技术栈',
    'about.research': '研究兴趣',
    'about.intro1': '我是 Coderdiao，北京大学元培学院计算机科学与技术专业本科生。',
    'about.education.cs': '计算机科学与技术（理学学士在读）',
    'about.education.cs.detail': '北京大学元培学院',
    'about.education.logic': '逻辑学（哲学双学位在读）',
    'about.education.logic.detail': '北京大学哲学系',
    'about.education.school': '中国人民大学附属中学',
    'about.education.school.detail': '北京',
    'about.education.present': '至今',
    'about.motto': '座右铭：Be the change you wish to see in the world.',
    'about.contact.addressVal': '北京市海淀区颐和园路5号',
    'about.research.line': '我的研究兴趣主要是 AI 基础设施，尤其是大语言模型（LLM）的高效推理。',
    'about.research.more':
      '结合计算机科学和逻辑学的学习，我也希望探索大语言模型与形式化验证、编程语言的交叉问题。'
  },
  es: {
    // Header
    'nav.home': 'Inicio',
    'nav.blog': 'Blog',
    'nav.about': 'Acerca de',
    'nav.search': 'Buscar',
    'nav.menu': 'Menú',
    'nav.language': 'Idioma',
    'nav.theme': 'Cambiar tema',
    'theme.system': 'Tema del sistema',
    'theme.dark': 'Tema oscuro',
    'theme.light': 'Tema claro',
    'about.toc': 'Índice',
    // Home
    'home.title': 'Coderdiao · Infraestructura de IA e inferencia eficiente en LLM',
    'home.affiliation': 'Colegio Yuanpei, Universidad de Pekín',
    'home.bio': 'Estudio informática y curso una segunda carrera en lógica.',
    'home.research':
      'Me interesa la infraestructura de IA, en especial la inferencia eficiente en grandes modelos de lenguaje.',
    'home.research.more':
      'También me interesan las relaciones entre estos modelos, la verificación formal y los lenguajes de programación.',
    'home.notes': 'Apuntes de clase seleccionados',
    'home.notes.language': 'En chino',
    'home.notes.ics-lab1-datalab': 'Data Lab',
    'home.notes.ics-lab1-datalab.detail': 'Operaciones con bits y representación numérica',
    'home.notes.a-01': 'Algoritmos de ordenación',
    'home.notes.a-01.detail': 'Implementación y complejidad',
    'home.allPosts': 'Todos los artículos',
    // Skills
    'skill.familiar': 'Familiar',
    'skill.exploring': 'Explorando',
    'skill.beginner': 'Principiante',
    // Counter
    'counter.pageViews': 'Vistas:',
    'counter.siteViews': 'Visitas del sitio:',
    'counter.siteUV': 'Visitantes:',
    'counter.comments': 'comentarios',
    // Footer
    'footer.policy': 'Política del sitio',
    'footer.powered': 'tema impulsado',
    // About
    'about.title': 'Acerca de',
    'about.contact': 'Información de contacto',
    'about.education': 'Educación',
    'about.tech': 'Tecnologías',
    'about.research': 'Intereses de investigación',
    'about.intro1':
      'Soy Coderdiao y estudio informática en el Colegio Yuanpei de la Universidad de Pekín.',
    'about.education.cs': 'Grado en Informática (B.S.)',
    'about.education.cs.detail': 'Colegio Yuanpei, Universidad de Pekín, Pekín, China',
    'about.education.logic': 'Lógica (B.Phil., segunda titulación)',
    'about.education.logic.detail': 'Departamento de Filosofía, Universidad de Pekín, Pekín, China',
    'about.education.school': 'Escuela Secundaria Afiliada a la Universidad Renmin de China',
    'about.education.school.detail': 'Pekín, China',
    'about.education.present': 'actualidad',
    'about.motto': 'Lema: Be the change you wish to see in the world.',
    'about.contact.addressVal': 'Calle Yiheyuan n.º 5, distrito de Haidian, Pekín, China',
    'about.research.line':
      'Me interesa la infraestructura de IA, en particular la inferencia eficiente en grandes modelos de lenguaje (LLM).',
    'about.research.more':
      'A partir de mis estudios de informática y lógica, también me interesa explorar las conexiones entre los LLM, la verificación formal y los lenguajes de programación.'
  }
}

/** TOC (table of contents) sidebar items are rendered by the theme component, so they can't carry `data-i18n`.
 *  They are matched back to the article headings by slug instead. */
const tocKeyBySlug: Record<string, string> = {
  'contact-information': 'about.contact',
  education: 'about.education',
  'tech-stack': 'about.tech',
  'research-interest': 'about.research'
}

export function getLang(): Lang {
  const saved = localStorage.getItem('lang')
  return saved === 'zh' || saved === 'en' || saved === 'es' ? saved : 'en'
}

export function applyTranslations(lang: Lang = getLang()): void {
  const dict = translations[lang]
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (key && dict[key] !== undefined) el.textContent = dict[key]
  })

  document.querySelectorAll<HTMLTimeElement>('time[data-i18n-date]').forEach((el) => {
    el.textContent = new Date(el.dateTime).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, {
      dateStyle: 'medium',
      timeZone: 'UTC'
    })
  })

  // About uses the theme's TOC. Leave blog headings in the original language.
  const toc = document.querySelector('.is-profile toc-heading')
  const tocTitle = toc?.querySelector('h2')
  if (tocTitle) tocTitle.textContent = dict['about.toc']
  toc?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    const slug = link.getAttribute('href')?.substring(1)
    const key = slug && tocKeyBySlug[slug]
    if (key && dict[key]) {
      link.textContent = dict[key]
      link.removeAttribute('aria-label')
    }
  })

  document.dispatchEvent(new CustomEvent('i18n-change', { detail: { lang } }))
}
