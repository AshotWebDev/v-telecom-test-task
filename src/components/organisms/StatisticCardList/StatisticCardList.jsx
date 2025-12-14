import React from 'react'
import { statisticCardsData } from '../../../data/statisticCardsData'
import StatisticCard from '../../molecules/StatisticCard/StatisticCard'

function StatisticCardList() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 py-4">
        {
            statisticCardsData.map(card => (
                <StatisticCard key={card.id} card={card} />
            ))
        }
    </div>
  )
}

export default StatisticCardList