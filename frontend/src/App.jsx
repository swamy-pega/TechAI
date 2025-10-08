//import { useState } from 'react'

//import viteLogo from '/vite.svg'
import './App.css'
//import {Route,Routes,useRoutes} from 'react-router-dom' 
//import generatearticle from './pages/generatearticle.jsx'
//import reviewResume from './pages/reviewResume.jsx'

import { Route, Routes } from 'react-router-dom';
import Layout from './pages/layout.jsx';
import GenerateArticle from './pages/generatearticle.jsx';
import ReviewResume from './pages/reviewResume.jsx';
import Dashboard from './pages/dashboard.jsx';
import GenerateImage from './pages/generateimage.jsx';
import Home from './pages/home';
import Quiz from './pages/quizSample.tsx';
//import { useState } from 'react'

function App() {
  


  return (  
    
      <div>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/ai' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='generate-article' element={<GenerateArticle />} />
            <Route path='review-resume' element={<ReviewResume />} />
            <Route path='generate-image' element={<GenerateImage />} />
            <Route path='sample-quiz' element={<Quiz />} />
          </Route>
        </Routes>
      </div>
    
  )
}

export default App
