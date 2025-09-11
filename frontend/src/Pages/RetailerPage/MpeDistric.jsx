import React from 'react'
import Layout from '../../Components/Layout'
import CardComponent from '../../Components/CardComponent'
import imageSrc from "../../assets/Image/mpedistric.png"



function MpeDistric() {
    return (
        <Layout sidebar>
            <CardComponent
                imageSrc={imageSrc}
                text={"Income Certificate"}
                linkTo={"/mpedistric/income-form"}
                
            />
            <CardComponent
                imageSrc={imageSrc}
                text={"Domicile Certificate"}
                linkTo={"/mpedistric/domicile-form"}
            />
            <CardComponent
                imageSrc={imageSrc}
                text={"Caste Certificate"}
                linkTo={"/mpedistric/cast-form"}
            />
        </Layout>
    )
}

export default MpeDistric
