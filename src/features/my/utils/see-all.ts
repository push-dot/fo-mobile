import { MY_TEXT as T } from '../constants'

export const followSeeAll = (count: number) => `${count}${T.unitPeople}${T.seeAll}`
export const followerSee = (count: number) => `${T.followerSee}${count}${T.unitPeople}${T.see}`
export const postsSeeAll = (count: number) => `${count}${T.unitCount}${T.seeAll}`
export const commentedSee = (count: number) => `${T.commentedSee}${count}${T.unitCount}${T.see}`
export const pushSeeAll = (count: number) => `${T.pushSeeAll}${count}${T.unitCount}${T.pushSeeAllTail}`
