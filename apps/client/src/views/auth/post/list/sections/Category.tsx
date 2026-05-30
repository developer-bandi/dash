import useGetCategories from '../hooks/useGetCategories'
import useSelectCategory from '../hooks/useSelectCategory'
import Chip from '@/ui/Chip/Chip'

const Category = () => {
  const { data: categories } = useGetCategories()
  const { category, selectCategory } = useSelectCategory()

  return (
    <div className="flex flex-wrap gap-2">
      <Chip selected={!category} onClick={() => selectCategory('')}>
        전체
      </Chip>
      {categories?.map((item) => (
        <Chip
          key={item.id}
          selected={category === item.id}
          onClick={() => selectCategory(item.id)}
        >
          {item.label}
        </Chip>
      ))}
    </div>
  )
}

export default Category
