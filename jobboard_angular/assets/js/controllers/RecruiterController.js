app.controller("RecruiterController", function($scope, $http, $location){

    $scope.company = {};
    $scope.job = { skills: "" };
    $scope.jobs = [];
    $scope.applications = [];

// ===== Pagination for Applications =====
$scope.currentPage = 1;
$scope.itemsPerPage = 5;

$scope.pageCount = function(list){
    if(!list) return 1;
    return Math.ceil(list.length / $scope.itemsPerPage) || 1;
};

$scope.prevPage = function(list){
    if($scope.currentPage > 1){
        $scope.currentPage--;
    }
};

$scope.nextPage = function(list){
    if($scope.currentPage < $scope.pageCount(list)){
        $scope.currentPage++;
    }
};

    // ✅ Save company profile
    $scope.saveCompany = function(){
        $http.post("api/recruiter/company.php", $scope.company)
        .then(function(res){
            alert(res.data.message);
        });
    };

    // ✅ Post job
    $scope.postJob = function(){

        let data = angular.copy($scope.job);

        // Convert comma-separated string to array
        if(typeof data.skills === 'string'){
            data.skills = data.skills.split(",").map(function(item){
                return item.trim();
            });
        }

        $http.post("api/jobs/add.php", data)
        .then(function(res){

            alert(res.data.message);

            if(res.data.status === 'success'){
                $scope.job = { skills: "" };
                $location.path('/recruiter-dashboard');
            }

        });
    };

    // ✅ Load recruiter's jobs
    $scope.loadJobs = function(){
        $http.get("api/recruiter/jobs.php")
        .then(function(res){
            $scope.jobs = res.data.data;
        });
    };

    // ✅ View applications for a job
    $scope.viewApplications = function(job_id){

        $http.get("api/recruiter/applications.php?job_id=" + job_id)
        .then(function(res){
            $scope.applications = res.data.data;
        });

    };

    // ✅ ⭐ NEW FEATURE — Approve Application
    $scope.approveApplication = function(app_id){

        $http.post("api/recruiter/approve.php", {
            app_id: app_id
        })
        .then(function(res){

            if(res.data.status === "success"){

                alert("Application Approved!");

                // 🔥 Update UI instantly (NO reload)
                $scope.applications.forEach(function(app){
                    if(app.app_id === app_id){
                        app.status = "approved";
                    }
                });

            }else{
                alert("Failed to approve application.");
            }

        }, function(){
            alert("Server error!");
        });

    };


    // ✅ ⭐ BONUS (STRONGLY RECOMMENDED) — Reject Application
    // Recruiters ALWAYS need approve + reject
    $scope.rejectApplication = function(app_id){

        $http.post("api/recruiter/reject.php", {
            app_id: app_id
        })
        .then(function(res){

            if(res.data.status === "success"){

                alert("Application Rejected!");

                $scope.applications.forEach(function(app){
                    if(app.app_id === app_id){
                        app.status = "rejected";
                    }
                });

            }else{
                alert("Failed to reject application.");
            }

        }, function(){
            alert("Server error!");
        });

    };


    // ✅ Auto-load jobs if on dashboard
    if($location.path() === '/recruiter-dashboard' || $location.path() === '/applications'){
        $scope.loadJobs();
    }

});
