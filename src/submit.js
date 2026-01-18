import gsap from "gsap";

export default function submit() {
    // const WEBHOOK_URL = 'https://boatforclaz2.app.n8n.cloud/webhook-test/project-6';

    // fetch(WEBHOOK_URL, {method: "POST", body:new FormData(form)});

    let tl = gsap.timeline();
    let tl2 = gsap.timeline();
    tl.to("#mainForm", {
        scale: 0.9,
        duration: 0.15,
        repeat: 4,
        yoyo: true
    });
    tl2.to("#mainForm", {
        y: -20,
        duration: 0.5
    })
    tl2.to("#mainForm", {
        rotateY: "180deg",
        duration: 0.5
    })
    tl2.to("#mainForm", {
        y: 20,
        duration: 0.5
    })
    tl.to("#formOverlay", {
        opacity: 1,
        visibility: "visible",
        duration: 0.5
    })
    tl.from("#dbms li", {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    });
    tl.from("#formOverlay i", {
        y: 100,
        opacity: 0,
        duration: 0.5
    })
    tl.from("#formOverlay p", {
        y: 50,
        opacity: 0,
        duration: 0.5
    })
}