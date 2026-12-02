import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/product-detail'
import { curtains } from '@/lib/curtains'

export function generateStaticParams() { return curtains.map(product => ({ slug: product.slug })) }
export default async function CurtainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = curtains.find(item => item.slug === slug)
  if (!product) notFound()
  return <ProductDetail product={product}/>
}
