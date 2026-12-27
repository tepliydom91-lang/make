import { execFileSync } from 'node:child_process'

const branch = execFileSync('git', ['symbolic-ref', '--short', 'HEAD'], {
  encoding: 'utf8',
}).trim()

const allowedBranches = ['main', 'develop']

const branchPattern =
  /^(feat|fix|refactor|chore|docs|test|ci|style|build)\/[a-z0-9]+(?:-[a-z0-9]+)*$/

if (!allowedBranches.includes(branch) && !branchPattern.test(branch)) {
  console.error(`Invalid branch name: ${branch}`)
  console.error('Use a name like feat/user-profile or fix/api-response')
  process.exit(1)
}

console.log(`Branch name is valid: ${branch}`)
