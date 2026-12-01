import {writeFileSync,mkdirSync,copyFileSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawnSync} from 'node:child_process';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);
if(args.includes('--help')){
  console.log('npm.cmd run journal -- --topic printing --title "今天打印的小物件" --text "过程和描述" --image "D:\\照片\\成品.jpg" [--subtopic 打印实物] [--portfolio three-d] [--publish] [--dry-run]');
  process.exit(0);
}
const options={images:[],publish:false,dryRun:false};
const valueFlags=new Set(['--topic','--title','--text','--image','--subtopic','--portfolio']);
for(let i=0;i<args.length;i++){
  const flag=args[i];
  if(flag==='--publish'){options.publish=true;continue;}
  if(flag==='--dry-run'){options.dryRun=true;continue;}
  if(!valueFlags.has(flag)||!args[i+1]||args[i+1].startsWith('--'))throw new Error(`参数缺失或不支持：${flag}`);
  const value=args[++i];
  if(flag==='--image')options.images.push(value);else options[flag.slice(2)]=value;
}
const topics=['editing','ai','three-d','printing','photography','programming','reporting'];
if(!topics.includes(options.topic))throw new Error(`请选择 topic：${topics.join(', ')}`);
if(!options.title?.trim()||options.title.length>100)throw new Error('标题须为 1–100 字。');
if(!options.text?.trim())throw new Error('请提供 --text 描述。');
if(options.portfolio&&!['three-d','editing','photography'].includes(options.portfolio))throw new Error('作品集分类为 three-d、editing 或 photography。');
const inputs=options.images.map(input=>{
  const file=path.resolve(input),ext=path.extname(file).toLowerCase();
  if(!['.jpg','.jpeg','.png','.webp','.avif'].includes(ext))throw new Error('图片支持 JPG / PNG / WebP / AVIF。');
  const stat=statSync(file);
  if(!stat.isFile()||stat.size>15*1024*1024)throw new Error('请使用小于 15 MB 的图片文件。');
  return {file,ext};
});
const id=`${new Date().toISOString().slice(0,10)}-${options.topic}-${randomUUID().slice(0,8)}`;
const images=inputs.map((input,i)=>({src:`/journal/${id}/${i+1}${input.ext}`,alt:`${options.title} · 照片 ${i+1}`}));
const meta={title:options.title.trim(),description:options.text.trim().slice(0,180),pubDate:new Date().toISOString(),topic:options.topic,...(options.subtopic?{subtopic:options.subtopic}:{}),images,...(options.portfolio?{portfolio:options.portfolio}:{}),draft:false};
const content=`---\n${Object.entries(meta).map(([key,value])=>`${key}: ${JSON.stringify(value)}`).join('\n')}\n---\n\n${options.text.trim()}\n`;
if(options.dryRun){console.log(content);process.exit(0);}
if(inputs.length){const folder=path.join(root,'public','journal',id);mkdirSync(folder,{recursive:true});inputs.forEach((input,i)=>copyFileSync(input.file,path.join(folder,`${i+1}${input.ext}`)));}
const folder=path.join(root,'src','content','journal');mkdirSync(folder,{recursive:true});writeFileSync(path.join(folder,`${id}.md`),content,{encoding:'utf8',flag:'wx'});
console.log(`已保存：/journal/${id}/。${options.publish?'准备发布。':'本地可预览；加 --publish 可同时发布。'}`);
if(options.publish){
  for(const command of ['npm run build','npx wrangler pages deploy dist --project-name my-blog']){
    const win=process.platform==='win32';
    const result=spawnSync(win?'cmd.exe':'sh',win?['/d','/s','/c',command]:['-c',command],{cwd:root,stdio:'inherit'});
    if(result.error)throw result.error;if(result.status!==0)process.exit(result.status??1);
  }
}
