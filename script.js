  document.addEventListener("DOMContentLoaded", function () {
  const searchBtn = document.getElementById("searchBtn");
  const modal = document.getElementById("buyForm");
  const closeBtn = document.getElementById("closeForm");

  // search
  searchBtn.addEventListener("click", function (e) {
    e.preventDefault()
    modal.style.display = "flex";
  });

  // إX
  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });

  // outم
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
    
  });
});
 

   

