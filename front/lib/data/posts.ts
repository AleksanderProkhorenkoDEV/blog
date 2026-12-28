import { cacheLife, cacheTag } from "next/cache";
import prisma from "../prisma/prisma"

export const getPosts = async (page: number = 1, limit: number = 10) => {
    'use cache'
    cacheLife('days')
    cacheTag('posts')
    const [posts, total] = await prisma.$transaction([
        prisma.post.findMany({
            select: {
                id: true,
                title: true,
                slug: true,
                published: true,
                archived: true,
                author: {
                    select: {
                        name: true
                    }
                },
                createdAt: true
            },
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { createdAt: "desc" },
        }),
        prisma.post.count()
    ]);

    return { posts, total, pages: Math.ceil(total / limit) }
}

export const getPostStats = async () => {
    const [total, published, metrics] = await prisma.$transaction([
        prisma.post.count(),
        prisma.post.count({ where: { published: true } }),
        prisma.postMetrics.aggregate({
            _sum: { views: true, likes: true }
        })
    ])

    return {
        total,
        published,
        views: metrics._sum.views ?? 0,
        likes: metrics._sum.likes ?? 0
    }
}

export const getPostById = async (id: string) => {
    'use cache'
    cacheLife("days")
    cacheTag(`post-${id}`)

    const idParse = Number(id)

    if (!Number.isInteger(idParse) || idParse <= 0) {
        throw new Error("ID inválido")
    }

    const post = await prisma.post.findUnique({
        select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
            content: true,
            authorId: true,
            published: true,
            categories: {
                select: {
                    categoryId: true,
                }
            }
        },
        where: { id: idParse }
    })

    return post;
}

export const getPublishedPost = async (category: string | undefined) => {
    'use cache'
    cacheLife('days')
    cacheTag('posts')

    const posts = await prisma.post.findMany({
        select: {
            id: true,
            title: true,
            slug: true,
            content: true,
            createdAt: true,
            categories: {
                select: {
                    category: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        },
        where: {
            published: true,
            archived: false,
            ...(category && {
                categories: {
                    some: {
                        category: {
                            name: category
                        }
                    }
                }
            })
        }
    })

    return posts;
}

export const getPostBySlug = async (slug: string) => {
    'use cache'
    cacheLife('days')
    cacheTag(`post-${slug}`)

    if (!slug) {
        return null;
    }

    const post = await prisma.post.findFirst({
        where: {
            slug: slug,
            published: true
        },
        select: {
            id: true,
            title: true,
            thumbnail: true,
            content: true,
            createdAt: true,
            categories: {
                select: {
                    category: {
                        select: { name: true }
                    }
                }
            },
            author: {
                select: { name: true }
            },
            metrics: {
                select: {
                    views: true,
                    likes: true
                }
            }
        }
    })

    return post
}


export const getBestPost = async () => {
    'use cache'
    cacheLife('hours')
    cacheTag('posts')

    const topMetric = await prisma.postMetrics.findFirst({
        orderBy: {
            views: 'desc'
        },
    })

    if (!topMetric) {
        return null
    }

    const post = await prisma.post.findFirst({
        where: {
            id: topMetric.postId,
            published: true
        },
        select: {
            id: true,
            title: true,
            slug: true,
            content: true,
            createdAt: true,
            categories: {
                select: {
                    category: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        }
    })

    return post;
}