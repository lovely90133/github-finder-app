import axios from 'axios'
const GITHUB_URL = process.env.REACT_APP_GITHUB_URL
const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN

const github = axios.create({
  baseURL: GITHUB_URL,
  headers: { Authorization: `token ${GITHUB_TOKEN}` },
})

// Get search results
export const searchUsers = async (text) => {
  const params = new URLSearchParams({
    q: text,
  })

  try {
    const response = await github.get(`/search/users?${params}`)
    return response.data.items
  } catch (error) {
    throw new Error(
      error.response?.data?.message || '搜索用户失败，请稍后重试'
    )
  }
}

// Get user and repos
export const getUserAndRepos = async (login) => {
  try {
    const [user, repos] = await Promise.all([
      github.get(`/users/${login}`),
      github.get(`/users/${login}/repos`),
    ])

    return { user: user.data, repos: repos.data }
  } catch (error) {
    throw new Error(
      error.response?.data?.message || '获取用户信息失败，请稍后重试'
    )
  }
}
