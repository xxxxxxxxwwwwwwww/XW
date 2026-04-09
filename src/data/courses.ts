export interface Course {
  id: string;
  name: string;
  description: string;
  icon: string;
  content: string;
}

export const courses: Course[] = [
  {
    id: "python-basics",
    name: "Python基础",
    description: "Python编程语言的基础知识和应用",
    icon: "🐍",
    content: "本课程主要介绍Python编程语言的基础知识，包括变量、数据类型、控制流、函数、模块等内容。通过本课程的学习，学生将掌握Python编程的基本技能，为后续的数据分析课程打下基础。"
  },
  {
    id: "data-analysis",
    name: "数据分析技术",
    description: "使用Python进行数据分析的核心技术",
    icon: "📊",
    content: "本课程主要介绍使用Python进行数据分析的核心技术，包括NumPy、Pandas、Matplotlib等库的使用，以及数据清洗、数据可视化、统计分析等内容。通过本课程的学习，学生将掌握数据分析的基本方法和技能。"
  },
  {
    id: "data-collection",
    name: "数据采集与处理",
    description: "从各种来源采集数据并进行处理的技术",
    icon: "🔍",
    content: "本课程主要介绍数据采集的方法和技术，包括网络爬虫、API调用、数据清洗等内容。通过本课程的学习，学生将掌握从各种来源采集数据并进行处理的能力。"
  },
  {
    id: "supply-chain-analysis",
    name: "供应链数据分析",
    description: "供应链管理中的数据分析方法",
    icon: "📦",
    content: "本课程主要介绍供应链管理中的数据分析方法，包括需求预测、库存管理、物流优化等内容。通过本课程的学习，学生将掌握供应链数据分析的基本方法和技能。"
  },
  {
    id: "database-principles",
    name: "数据库原理与应用",
    description: "数据库的基本原理和应用",
    icon: "🗃️",
    content: "本课程主要介绍数据库的基本原理和应用，包括关系型数据库、SQL语言、数据库设计等内容。通过本课程的学习，学生将掌握数据库的基本概念和操作技能。"
  }
];
