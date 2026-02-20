import React from 'react'
import {categoryInfos} from './images/CategoryFullInfo';
import CategoryCard from './CategoryCard';
import classes from './Category.module.css';

const Category = () => {
  return (
    <section className={classes.category__container}>
        {
            categoryInfos?.map((infos) => {
                return <CategoryCard key= {infos.name} data={infos}/>
            })
        }
    </section>
  )
}

export default Category