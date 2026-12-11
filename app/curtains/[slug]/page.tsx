import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/product-detail'
import { curtains } from '@/lib/curtains'

export function generateStaticParams() {
  return curtains.map(product => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = curtains.find(item => item.slug === slug)
  if (!product) return { title: 'Atrium | คอลเลกชันผ้าม่าน' }
  return {
    title: `${product.name} (${product.thai}) | Atrium`,
    description: product.description,
  }
}

export default async function CurtainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = curtains.find(item => item.slug === slug)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
