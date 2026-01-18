import gsap from 'gsap'

export default function starter(){

    
    //timelines
    let t1 = gsap.timeline();
    let t2 = gsap.timeline();
    
    //sequence
    t1.from("#mainForm",{
        width: 0,
        duration: 0.5
    })
    t1.from("#account",{
        opacity:0,
        y:50,
        duration:0.3
    })
    t1.from("#accountImage",{
        opacity:0,
        y:50,
        duration:0.2
    })
    t1.from("#name",{
        opacity:0,
        y:30,
        duration:0.5
    })
    t1.from("#title",{
        opacity:0,
        y:20,
        duration:0.5
    })
    t2.from("#trends div",{
        opacity:0,
        y:50,
        duration:0.5,
        stagger:0.5,
        background:"black"
    })
    t2.from("#links div",{
        opacity:0,
        y:50,
        duration:0.5,
        stagger:0.5
    })
    t2.from("#submit",{
        opacity:0,
        width:0
    })
}