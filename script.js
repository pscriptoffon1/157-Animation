function bottom1(){
    $('.ball').animate({
        top: '510px',
        left: '100px',
        transition: '1.5s'
    });
       $('.ball').css({
        'background-color': 'green',
        'transition': '3s',
        'height': '200px',
        'width': '200px'
    });
}

setTimeout(bottom1, 1000);

function top1(){
    $('.ball').animate({
        top: '100px',
        left: '150px',
        transition: '1.5s'
    });

    $('.ball').css({
        'background-color': 'red',
        'transition': '3s',
        'height': '100px',
        'width': '100px'
    });
}

setTimeout(top1, 3000);