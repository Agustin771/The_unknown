import {getArticles} from '@/lib/articles';import Box from './Box';
export const metadata={title:'Search'};
export default function Page(){return <Box items={getArticles().map(({slug,title,excerpt,tags})=>({slug,title,text:`${title} ${excerpt} ${tags.join(' ')}`.toLowerCase()}))}/>}
