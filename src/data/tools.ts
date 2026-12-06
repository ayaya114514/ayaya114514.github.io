export type Tool = {
  title: string
  href: string
  icon: { path: string; accentPath: string }
  description?: string
}

export const ayayaJp: Tool = {
  title: 'AyayaJp',
  href: 'https://ayaya114514.github.io/AyayaJp/',
  icon: {
    path: 'M17 8V6a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2H12M7 10h7m-3.5-2v2m-2 0c.6 2.8 2.4 4.8 5.5 6m-1.5-6c-.7 2.8-2.5 4.8-5.5 6',
    accentPath: 'M16 20h1a4 4 0 0 0 0-8h-1m2-2-2 2 2 2'
  },
  description: '单词语法练习'
}

export const ayayaJpInput: Tool = {
  title: 'AyayaJpInput',
  href: 'https://ayaya114514.github.io/AyayaJpInput/',
  icon: {
    path: 'M5.5 4.5H13l-2.5 3M9 6.5c0 2-.7 3.4-2.5 4.5M4 14h16m-15 4.5h2.5m9 0H19',
    accentPath: 'M17.5 4.5V11m-7 7.5h3'
  },
  description: '日语输入法'
}
