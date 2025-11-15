import React from 'react'
import { Link  } from 'react-router-dom'
import {corta} from '../Utils/corta'
import config from '../../config.json' //link do back end
const SERVER = config.server


export  default  class GerirUtilizadores extends React.Component{
    constructor(){
        super()
        this.state =
        {
            contactUs: [],
            userName: "",
            path:""
        }

    }

    //quando o componete e carregado captura os dados
    async componentDidMount(){
        await this.getContactUs()
    }

    //metedo que captura os dados 
    async getContactUs(){
        const contactUs = await fetch(SERVER+'/contactUs')
        let data = await contactUs.json()
        this.setState({contactUs : data})
    }
    
    //apaga e atualiza os dados
    async delete(id){
        const res = await fetch(SERVER+'/deletecontactUs/'+ id ,  {method : 'DELETE'})
        if(res.ok){ 
            this.getContactUs()
        }else
            alert ("erro ao apagar")
    }
    //mostra a lista dos dados no html
    render(){
        return (
            <div class="row">
                <div class="container">
                    <div class="col-12">
                        <h1 class="mt-4 mb-4" align="center">Lista de Contact Us</h1>
                    </div>
                    <h1 align="center" class="mt-5"></h1>

                    {this.state.contactUs.map((item) => 
                        
                        <div class="row mt-5 back mb-5">
                            <div class="col-1 ml-5  mr-3">
                                <img class="img2" src={images(`./${corta(item.userFoto)}`)} height="100px" alt=""/>
                            </div>
                            <div class="col-9">

                                    <h5>{item.userEmail}</h5>
                                    <p>{item.mensagem}</p>
                                    
                            </div>
                            <div class="col-1">
                             <p>aqui era um apagar</p>   
                            </div>
                        </div>
                    )} 
                </div>
            </div>


        )
    }
}

