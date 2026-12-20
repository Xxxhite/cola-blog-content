// 日记数据配置
// 用于管理日记页面的数据

export interface DiaryItem {
    id: number;
    content: string;
    date: string;
    images?: string[];
    location?: string;
    mood?: string;
    tags?: string[];
}

// 示例日记数据

const diaryData: DiaryItem[] = [
    // {
    //     id: ,
    //     content:
    //         "",
    //     date: "",
    //     mood: "",
    //     tags: []
    // },
    {
        id: 1,
        content:
            "随便写点东西放在这里，调这个配置实在是太累人了，啥时候能搞完我说。",
        date: "2026-06-26 05:12:10",
        mood: "🙃",
        tags: ["呟き"]
    },
    {
        id: 2,
        content:
            "c拿下！以为是什么结果是个小问题，感恩hxd激情援助，至此也算是能用了。",
        date: "2026-06-27 03:07:08",
        mood: "🥰",
        tags: ["呟き"]
    },
    {
        id: 3,
        content:
            "bw票抢到了有感觉吗。",
        date: "2026-06-27 12:15:00",
        images: ["/images/diary/3.webp"],
        mood: "🥰",
        tags: ["呟き"]
    },
    {
        id: 4,
        content:
            "距离上次起床已经38个小时了……",
        date: "2026-06-28 00:00:00",
        mood: "🥱",
        tags: ["呟き"]
    },
    {
        id: 5,
        content:
            "期末考试你在无差别的攻击所有人！",
        date: "2026-06-30 00:10:44",
        images: ["/images/diary/5.webp"],
        mood: "😡",
        tags: ["呟き"]
    },
    {
        id: 6,
        content:
            "无题。",
        date: "2026-07-08 17:39:51",
        images: ["/images/diary/6.webp"],
        mood: "🐵",
        tags: ["呟き"]
    },
    {
        id: 7,
        content:
            "原来bw是这种感觉。。",
        date: "2026-07-12 17:39:00",
        images: ["/images/diary/7.webp"],
        mood: "😢",
        tags: ["呟き"]
    },
    {
        id: 8,
        content:
            "一年没回家了，有什么变化吗。",
        date: "2026-07-14 18:20:00",
        mood: "🤔",
        tags: ["呟き"]
    },
    {
        id: 9,
        content:
            "我叫你出来是解决问题的，不是让你跟着一起卡的好吗？？",
        date: "2026-08-04 01:50:00",
        images: ["/images/diary/9.webp"],
        mood: "😅",
        tags: ["呟き"]
    },
    {
        id: 10,
        content:
            "我的相机永远的离开了我...",
        date: "2026-08-08 18:16:00",
        mood: "😭",
        tags: ["呟き"]
    },
    {
        id: 11,
        content:
            "😚😚😚",
        date: "2026-08-10 03:22:00",
        images: ["/images/diary/11.webp"],
        mood: "😚",
        tags: ["呟き"]
    },
    {
        id: 12,
        content:
            "全都对上了。",
        date: "2026-08-16 19:39:00",
        images: ["/images/diary/12.webp"],
        mood: "😋",
        tags: ["呟き"]
    },
    {
        id: 13,
        content:
            "这ai练到位了。",
        date: "2026-10-20 09:42:00",
        images: ["/images/diary/13.webp"],
        mood: "🥬",
        tags: ["呟き"]
    },
    {
        id: 14,
        content:
            "什么叫在机房电脑玩zmd？",
        date: "2026-10-23 10:00:00",
        images: ["/images/diary/14.webp"],
        mood: "🤔",
        tags: ["呟き"]
    },
    {
        id: 15,
        content:
            "",
        date: "2026-11-05 13:52:00",
        images: ["/images/diary/15.webp"],
        mood: "🥤",
        tags: ["呟き"]
    },
    {
        id: 16,
        content:
            "测试一下。",
        date: "2026-11-21 02:32:00",
        mood: "🤔",
        tags: ["呟き"]
    },
    {
        id: 17,
        content:
            "抢到终末回响的我be like: ",
        date: "2026-11-29 19:01:00",
        images: ["/images/diary/17.gif"],
        mood: "😎",
        tags: ["呟き"]
    },
    {
        id: 18,
        content:
            "学校机房也干了。（顺便测试多图排版）",
        date: "2026-12-04 14:22:00",
        images: [
            "/images/diary/18_1.webp",
            "/images/diary/18_2.webp"
        ],
        mood: "🤔",
        tags: ["呟き"]
    },
    {
        id: 19,
        content:
            "好有感觉。",
        date: "2026-12-10 15:35:00",
        images: ["/images/diary/19.webp"],
        mood: "🍷",
        tags: ["呟き"]
    },
    {
        id: 20,
        content:
            "你们两个之中有两个很可爱。",
        date: "2026-12-17 00:03:08",
        images: ["/images/diary/20.webp"],
        mood: "🥰",
        tags: ["呟き"]
    },
    {
        id: 21,
        content:
            "下雪了。",
        date: "2026-12-19 17:38:00",
        images: ["/images/diary/21.webp"],
        mood: "❄️",
        tags: ["呟き"]
    },
    {
        id: 22,
        content:
            "修了，休了。",
        date: "2026-12-20 17:38:00",
        images: ["/images/diary/22.webp"],
        mood: "😴",
        tags: ["呟き"]
    }
];

// 获取日记列表（按时间倒序）
// @ts-ignore
import {parseDateWithSiteTimezone} from "@utils/date-utils";

export const getDiaryList = (limit?: number) => {
    const sortedData = [...diaryData].sort(
        (a, b) => parseDateWithSiteTimezone(b.date).getTime() - parseDateWithSiteTimezone(a.date).getTime(),
    );

    if (limit && limit > 0) {
        return sortedData.slice(0, limit);
    }

    return sortedData;
};

// 获取所有标签
export const getAllTags = () => {
    // @ts-ignore
    const tags = new Set<string>();
    for (const item of diaryData) {
        if (item.tags) {
            for (const tag of item.tags) {
                tags.add(tag);
            }
        }
    }
    // @ts-ignore
    return Array.from(tags).sort();
};
