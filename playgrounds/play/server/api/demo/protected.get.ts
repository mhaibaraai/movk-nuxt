export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)

  const authHeader = getHeader(event, 'authorization')
  if (!session?.user || !session.token || authHeader !== `Bearer ${session.token}`) {
    throw createError({ statusCode: 401, message: '未登录' })
  }

  await new Promise(r => setTimeout(r, 200))

  return {
    code: 200,
    message: 'ok',
    data: {
      user: session.user,
      authenticated: true,
      checkedAt: new Date().toISOString()
    }
  }
})
