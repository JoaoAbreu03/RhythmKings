import React , { useState } from 'react'
import config from '../config.json'//link do back end
import img from '../assets/imagens/user.png'
import { getCookie } from './Utils/getCookie';
import { corta } from './Utils/corta';
const SERVER = config.server

//envia os dados para enserir na base de dados
function Form() {
    
    const [user, setUser] = useState(getCookie("id"));
    const [mensagem, setMensagem] = useState("");
    


    const upload= async (event) => {
        event.preventDefault();
    
        try {
            const uploadResponse = await fetch(SERVER+'/contactUs/new', {
                method: 'POST',
                body:  JSON.stringify({user : user, mensagem : mensagem }), 
                headers : {'Content-Type' : 'application/json'}
            });
            
            if(uploadResponse.ok){
                alert("inserido com sucesso")
                window.history.back()
            }
            else
                alert("nao foi possivel inserir")
            
            
            } catch (error) {
        console.error('Erro ao ao inserir a imagem:', error);
        }
    };
    
    
    
    return (
        
        <div>
           

            <form class="form" action=""  onSubmit={upload}>
                <div class="mb-3">
                    <label for="exampleFormControlTextarea1" class="form-label">Mensagem:</label>
                    <textarea class="form-control" id="exampleFormControlTextarea1" rows="4" value={mensagem} onChange={(e) => setMensagem(e.target.value)} ></textarea>
                </div> 
                <div class="mb-3">
                    <input type="submit" class="salvar" value="Salvar"/>
                </div>
            </form>

        
        </div>
    );
}

    
export  default  class ContactUs extends React.Component{
    render(){
        return (
            <div>
                <h5 align="center" class="mt-5 heading">Inserir Destinos</h5>
                <div class="container ">
                    <Form></Form>
                </div>

            </div>
        )
    }
}