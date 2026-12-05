import { renderToString } from 'react-dom/server'
import { App } from './App'
import { pageMeta } from './content/pages'

export function render(url = '/') {
  return renderToString(<App path={url} />)
}

export { pageMeta }
