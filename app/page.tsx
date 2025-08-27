import { HomePage } from "@/components/home-page"
import { getPromptsFromFiles } from "@/lib/prompts-server"
import { getAllCategories } from "@/lib/prompts"

export default async function Page() {
  const prompts = await getPromptsFromFiles()
  const categories = getAllCategories(prompts)
  
  return <HomePage initialPrompts={prompts} initialCategories={categories} />
}
