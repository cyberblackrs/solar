jQuery(document).ready(function($) {
  $('.item').each(function() {
    const $item = $(this);

    const $firstBtn = $item.find('.ulflex li').first();
    const firstAno = $firstBtn.data('ano');

    // Ativar primeiro botão e conteúdo
    $firstBtn.addClass('active');

    const $firstContent = $item.find(`.content[data-content="${firstAno}"]`);
    $firstContent.addClass('active').slideDown(500).css({
      visibility: 'visible'
    });

    // Ativar primeiro item-list e exibir documentos
    $firstContent.find('.item-list').first().addClass('active');
    $firstContent.find('.item-list .documents-list').hide(); // esconder todos inicialmente
    $firstContent.find('.item-list.active .documents-list').slideDown(300).css({
      visibility: 'visible'
    });

    // Clique nos botões de ano
    $item.find('.ulflex li').on('click', function() {
      const ano = $(this).data('ano');

      // Alternar botões ativos
      $item.find('.ulflex li').removeClass('active');
      $(this).addClass('active');

      // Ocultar todos os conteúdos
      $item.find('.content').removeClass('active').slideUp(500).css({
        visibility: 'hidden'
      });

      // Mostrar conteúdo correspondente
      const $contentToShow = $item.find(`.content[data-content="${ano}"]`);
      $contentToShow.addClass('active').slideDown(500).css({
        visibility: 'visible'
      });

      // Alternar a primeira item-list como ativa
      $contentToShow.find('.item-list').removeClass('active');
      $contentToShow.find('.item-list .documents-list').slideUp(300).css('visibility', 'hidden');

      const $firstList = $contentToShow.find('.item-list').first();
      $firstList.addClass('active');
      $firstList.find('.documents-list').slideDown(300).css('visibility', 'visible');
    });

    // Clique no título para expandir/collapsar item-list
    $item.find('.item-list h4').on('click', function() {
      const $parentList = $(this).closest('.item-list');

      if ($parentList.hasClass('active')) {
        $parentList.removeClass('active');
        $parentList.find('.documents-list').slideUp(300).css('visibility', 'hidden');
      } else {
        $parentList.addClass('active');
        $parentList.find('.documents-list').slideDown(300).css('visibility', 'visible');
      }
    });
  });
});