// DOM Selected

// // const el = $("p")
// // const el1 = document.getElementsByTagName("p")
// // const el2 = document.querySelector("p")

// const el = $(".world")


// console.log(el)

// DOM Manipulation

//html
// const el = $("#text")
// el.html("<h1>Hello World</h>")

// //.attr()
// const inp = $("input")
// // inp.attr("type", "checkbox")

// // add & remove class
// el.addClass("red")
// el.addClass("blue")
// el.removeClass()

// // css()
// inp.css({
//     border: "1px solid red",
//     marginLeft: "100px"
// })

// DOM Event
const btnShow = $("#show")
const btnHide = $("#hide")
const btnFadeIn = $("#fadeIn")
const btnFadeOut = $("#fadeOut")
const btnToogle = $("#toogle")

const div = $("div")

btnShow.click(function() {
    div.show("slow")
})

btnHide.click(function() {
    div.hide("slow")
})

btnFadeIn.click(function() {
    div.fadeIn("slow")
})

btnFadeOut.click(function() {
    div.fadeOut("slow")
})

btnToogle.click(function() {
    div.SlideToggle()
})