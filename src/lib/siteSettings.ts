import { sanityClient, sanityConfigured } from '@/sanity/client'
export type SiteVisualSettings = { heroImageUrl?: string | null, groupImageUrl?: string | null, aboutImageUrl?: string | null }
const query=`*[_type == "siteSettings"][0]{"heroImageUrl":heroImage.asset->url,"groupImageUrl":groupImage.asset->url,"aboutImageUrl":aboutImage.asset->url}`
export async function getSiteVisualSettings():Promise<SiteVisualSettings>{
  if(!sanityConfigured||!sanityClient)return {}
  try{return await sanityClient.fetch<SiteVisualSettings>(query,{}, {next:{revalidate:120}})||{}}catch{return {}}
}
