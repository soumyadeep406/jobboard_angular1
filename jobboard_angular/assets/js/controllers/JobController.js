app.controller("JobController", function ($scope, $http, $location, AuthService) {

    $scope.jobs = [];
    $scope.selectedJob = null;

    $scope.search = {
        skill: "",
        location: ""
    };

    // Pagination
    $scope.currentPage = 1;
    $scope.totalPages = 1;

    // Get role
    var role = AuthService.getRole();
    $scope.userRole = role;
    $scope.userRole = role ? role.toLowerCase() : '';

    // =========================
    // LOAD JOBS (Search + Pagination)
    // =========================
    $scope.loadJobs = function (page = 1) {

        var url = "api/jobs/list.php?page=" + page +
            "&skill=" + encodeURIComponent($scope.search.skill) +
            "&location=" + encodeURIComponent($scope.search.location);

        $http.get(url).then(function (res) {

            if (res.data.status === "success") {

                $scope.jobs = res.data.data;
                $scope.totalPages = res.data.totalPages;
                $scope.currentPage = res.data.currentPage;

                // Auto select first job on page
                if ($scope.jobs && $scope.jobs.length > 0) {
                    $scope.selectJob($scope.jobs[0]);
                } else {
                    $scope.selectedJob = null;
                }
            }

        });

    };

    // =========================
    // SELECT JOB
    // =========================
    $scope.selectJob = function (job) {
        $scope.selectedJob = job;
    };

    // =========================
    // APPLY FOR JOB
    // =========================
    $scope.applyJob = function () {

    if ($scope.userRole !== 'job_seeker') {
        alert("Only job seekers can apply for jobs.");
        return;
    }

    $http.post("api/jobs/apply.php", {
        job_id: $scope.selectedJob.job_id
    }).then(function (res) {
        alert(res.data.message);
    });
};

$scope.saveJob = function (jobId) {

    if ($scope.userRole !== 'job_seeker') {
        alert("Only job seekers can save jobs.");
        return;
    }

    $http.post("api/jobs/save.php", {
        job_id: jobId
    }).then(function (res) {
        alert(res.data.message);
    });
};

    // =========================
    // PAGINATION CONTROLS
    // =========================
    $scope.nextPage = function () {
        if ($scope.currentPage < $scope.totalPages) {
            $scope.loadJobs($scope.currentPage + 1);
        }
    };

    $scope.prevPage = function () {
        if ($scope.currentPage > 1) {
            $scope.loadJobs($scope.currentPage - 1);
        }
    };

    // =========================
    // SEARCH BUTTON (Reset to page 1)
    // =========================
    $scope.searchJobs = function () {
        $scope.loadJobs(1);
    };

    // Initial load
    $scope.loadJobs(1);

});
