import {getArticles} from '@/lib/articles';import {categories,URL_} from '@/lib/site';
export default function sitemap(){return ['',...Object.keys(categories).map(c=>'/'+c),...getArticles().map(a=>'/articles/'+a.slug),'/about-us','/contact'].map(p=>({url:URL_+p}))}
