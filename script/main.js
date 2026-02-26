import { sec1_action, sec2_action, sec3_action } from "./action.js";
import { Section,scrollHandler } from "./utils.js";
const Flag = {
        cracked: 0,
        scroll: scrollHandler(),
        section: 1,
        typed: { text_1: false },
    };

$(function () {
    const sec_1 = new Section($(".sec-1"), sec1_action, Flag);
    const sec_2 = new Section($(".sec-2"), sec2_action, Flag);
    const sec_3 = new Section($(".sec-3"), sec3_action, Flag);
    const sections = [sec_1, sec_2, sec_3];
    const scroll = scrollHandler()
    Flag.scroll = scroll
    console.log(Flag.scroll)
    if ($(window).scrollTop() !== 0) {
        sections.forEach((sec, i) => {
            const p = sec.progress();

            if (p >= 1) {
                sec.action();
                Flag.section = i+1;
            }
        });
    }
    //초기화
    $("#contents").css("width", $("main").width());

    $(window).on("scroll", function () {
        const currentSec = sections[Flag.section - 1];
        currentSec.action();
        if (currentSec.isCompleted) {
            Flag.section++;
        }
    });
    $(window).trigger("scroll");
});
