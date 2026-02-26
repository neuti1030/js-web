export class Section {
    constructor($target, callback, Flag) {

        this.$target = $target;
        this.length = $target.height();
        this.startTop = $target.offset().top;
        this.isCompleted = false;
        this.callback = callback;
        this.flag = Flag;
    }
    //화면 리사이징시 호출
    update() {
        this.length = this.$target.height();
        this.startTop = this.$target.offset().top;
    }
    //진행도
    progress() {
        const p = ($(window).scrollTop() - this.startTop) / this.length;
        return Math.max(0, Math.min(1, p));
    }
    //스크롤 애니메이션 호출
    action() {
        if (this.isCompleted) return;
        let t = this.progress();
    
        this.callback(this.$target, t, this.flag);
        if (t >= 1) {
            this.isCompleted = true;
            
        }
    }
}

export const typetext = (id,option)=> {

    return {
        setCallback:(callback)=>{
        document
            .querySelector(id)
            .addEventListener("th.endType", function (e) {
                console.log(callback+">콜백");
                callback()
            });
            console.log(id+">콜백 설정완료");
        },        
        type:()=>{
            TypeHangul.type(id, option);
            console.log(id+"[출력]");
        }
    }
}

export const scrollHandler = ()=>{

    const handler = (e) => {
        e.preventDefault();
    };
    return {
        lock: () =>{
            window.addEventListener("wheel",handler, { passive: false });
            window.addEventListener("touchmove", handler, { passive: false }); // 모바일 대비
            document.body.style.overflow = 'hidden';
            console.log("lock")
    
        },
        unlock:() =>{
    
            window.removeEventListener("wheel", handler);
            window.removeEventListener("touchmove", handler);
            document.body.style.overflow = '';
            console.log("unlock")
        },
    }
}