import React from 'react'

 function ShowResult(props) {
    
  return (
    <>
    <h1>Ranking</h1>
    <select onChange={(e) => props.rankFunction(e.target.value)}>
                <option selected disabled >Select Rank</option>


                {props.ranking.map((v, i) => {
                    return (
                        <option key={i}>{v.rank_name}</option>


                    )
                })}
            </select>
    {props.selectRank
                ?
                <select onChange={(e) => props.setSubRankValue(e.target.value)}>
                <option selected disabled>Select Sub  Rank</option>


                {props.subrank.map((v, i) => {
                    return (
                        <option key={i}>{v.sub_rank}</option>


                    )
                })}
            </select> : null
            }
            {
                props.selectSubRank
                ?
                <select onChange={(e)=>props.getRanking(e.target.value)}>
                <option selected disabled >Select Formate</option>


                {props.childRank.map((v, i) => {
                    return (
                        <option key={i}>{v.sub_rank}</option>


                    )
                })}
            </select>:null
            }

        
    </>
  )
}
export default ShowResult