import React, { use, useEffect, useState } from 'react'
import ShowResult from './ShowResult'
import axios from 'axios'

function Cricket() {
  const [cricketData, setCricketData] = useState([])
    const [selectRank, setselectRank] = useState("")
    const [selectChildRank, setselectChildRank] = useState("")
    const [selecSubtRank, setSubselectRank] = useState("")


    const [rank, setRanks] = useState([{
        "rank_name":"Man Ranking",
    },{
        "rank_name":"Woman Ranking",
    }])


    const [subRank, setsubRank] = useState([{
        "sub_rank":"batsmen",
    },{
        "sub_rank":"bowlers",
    },
    {

      "sub_rank":"all-rounders"
    },
    {
       "sub_rank":"teams"
    },
  ])


  const [childRank, setChildRank] = useState([{

    "sub_rank":"odis",
},{
    "sub_rank":"tests",
},
{

  "sub_rank":"t20s"
},

])



useEffect(()=>{
  fetchData()
},[])

const fetchData = () => {
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:   "https://rest.entitysport.com/v2/iccranks?token=ec471071441bb2ac538a0ff901abd249",
    headers: {},
  };

  axios
    .request(config)
    .then((response) => {
      console.log(response.data.response);
      setCricketData(response.data.response); 
    })
    .catch((error) => {
      console.log(error);
    });
};
    const setRankValue =(name)=>{
      console.log(name);  
      setselectRank(name)
      setSubselectRank("")

    }


    const setSubRankValue =(name)=>{
      console.log(name);  
      setSubselectRank(name)
    }
    

    const getRanking=(name)=>{
      console.log(cricketData);
      

    }
  return (
    <>
      <h1>Mian page</h1>
      <ShowResult
       ranking={rank}
       subrank={subRank}
      selectRank={selectRank}
      rankFunction={setRankValue}
      childRank={childRank}
      selectSubRank={selecSubtRank}
      setSubRankValue={setSubRankValue}
      setselectChildRank={setselectChildRank}
      getRanking={getRanking}/>


    </>
  )
}
export default Cricket