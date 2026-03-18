import createHttpError from 'http-errors'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'


export default async function authenticate(req, res, next) {
  const authorization = req.headers.authorization
  if (!authorization || !authorization.startsWith('Bearer')) {
    return next(createHttpError[401]('Unauthorized 1'))
  }

  // ดึง token ออกมา
  const token = authorization.split(' ')[1]

  // ถ้าไม่มี token
  if (!token) {
    return next(createHttpError[401]('Unauthorized 2'))
  }

  // verify token
  const payload = jwt.verify(token, process.env.JWT_SECRET)

  // เอา ID ใน payload ไปหา user
  const foundUser = await prisma.user.findUnique({
    where: { id: payload.id }
  })

  if (!foundUser) {
    return next(createHttpError[401]('Unauthorized 3'))
  }

  // เอา password createdAt updatedAt ออก
  const { password, createdAt, updatedAt, ...userInfo } = foundUser

  // ฝากข้อมูล userInfo ไปกับ req
  req.user = userInfo
  next()
}