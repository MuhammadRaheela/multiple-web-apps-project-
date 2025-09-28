import '../index.css'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

function FakeStoreApi() {
  let [category, setCategory] = useState([])
  let [product, setProduct] = useState([])



  useEffect(() => {
      getApiCategory()
  }, [])

  const getApiCategory =()=>{
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: 'https://fakestoreapi.com/products/categories',
        headers: {},
      };
      
      axios
      .request(config)
      .then((response) => {
        console.log((response.data));
        setCategory(response.data)
        getApiCategoryProduct(response.data [0])
      })
      .catch((error) => {
        console.log(error);
      });
      
  }


  const getApiCategoryProduct=(name)=>{
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: `https://fakestoreapi.com/products/category/${name}`,
        headers: {},
      };
      
      axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        setProduct(response.data)
      })
      .catch((error) => {
        console.log(error);
      });
  }

    return (
    <>
    <h1>
  Store Api
</h1>

    
    {
        category.map((v,i)=>{
          return(
                <button className='btn' key={i} onClick={() => getApiCategoryProduct(v)} style={{marginLeft:"200px",backgroundColor:"black",color:"wheat"}}>{v}</button>
          )
              })
    }



<div className="flex-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {product.map((v, i) => (
          <div
            key={i}
            style={{
              width: '300px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '16px',
              margin: '16px',
              fontFamily: 'Arial, sans-serif',
              textAlign: 'center',
            }}
          >
            <img
              src={v.image}
              alt={v.title}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '8px 8px 0 0',
                marginBottom: '12px',
              }}
            />
            <h5 style={{ fontSize: '18px', marginBottom: '8px', color: '#333' }}>{v.title}</h5>
            <p style={{ fontSize: '14px', marginBottom: '8px', color: '#555' }}>{v.description}</p>
            <h6 style={{ fontSize: '16px', marginBottom: '8px', color: '#4CAF50' }}>Price: ${v.price}</h6>
            <h6 style={{ fontSize: '14px', marginBottom: '8px', color: '#888' }}>Category: {v.category}</h6>
            <h6 style={{ fontSize: '12px', marginBottom: '8px', color: '#aaa' }}>ID: {v.id}</h6>
          </div>
        ))}
      </div>

    </>
  )
}


export default FakeStoreApi
