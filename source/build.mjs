import {build} from 'vite'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
process.env.NODE_ENV='production'
const common={root:process.cwd(),publicDir:false,configFile:false,define:{'process.env.NODE_ENV':'"production"'},oxc:{jsx:{runtime:'automatic'}}}
await build({...common,ssr:{noExternal:['lucide-react']},build:{ssr:resolve('src/render.tsx'),outDir:'ssr',rollupOptions:{output:{entryFileNames:'render.mjs'}}}})
const {render}=await import('./ssr/render.mjs')
const html=fs.readFileSync('page-template.html','utf8').replace('<!--ROOT-->',()=>render())
await build({...common,build:{target:'es2020',outDir:'compiled',rollupOptions:{input:resolve('src/client.tsx'),output:{entryFileNames:'portfolio.js',legalComments:'inline'}}}})
fs.writeFileSync('../index.html',html)
fs.copyFileSync('compiled/portfolio.js','../portfolio.js')
