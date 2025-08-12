$(document).ready(function () {
    function isInViewport($el) {
      const rect = $el[0].getBoundingClientRect();
      const windowHeight = $(window).height();
      return (
        rect.top <= windowHeight * 0.9 &&  // Visible from top
        rect.bottom >= windowHeight * 0.1  // Still partially visible
      );
    }

    function isOutOfViewport($el) {
      const rect = $el[0].getBoundingClientRect();
      return (
        rect.bottom < 0 || rect.top > $(window).height()
      );
    }

    function handleLazySections() {
      $('.lazy').each(function () {
        const $el = $(this);
        if (isInViewport($el)) {
          $el.addClass('loaded');
        } else if (isOutOfViewport($el)) {
          $el.removeClass('loaded'); // Reset when out of view
        }
      });
    }

    // Initial and scroll trigger
    handleLazySections();
    $(window).on('scroll resize', function () {
      handleLazySections();
    });
  });