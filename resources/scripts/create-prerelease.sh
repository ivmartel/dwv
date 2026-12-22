#!/bin/bash
#Script to create a pre-release: beta or release candidate (rc).

# exit when any command fails
set -e

# print usage information
usage() {
  echo ""
  echo "Usage: $0 [-v version] [-c] [-s step]"
  echo -e "  -v The pre-release version, format 'm.n.p-(beta|rc).b'"
  echo -e "     (optional, defaults to the package.json version with an"
  echo -e "     incremented pre-release number, or to it as is when"
  echo -e "     starting after step 1)"
  echo -e "  -c Create a release candidate: from a beta version, start"
  echo -e "     the rc series at 'rc.1' (optional, ignored with -v)"
  echo -e "  -s The step at which to start (optional, [1,5])"
  echo -e "Examples:"
  echo -e "> create-prerelease                     (next beta or rc)"
  echo -e "> create-prerelease -c                  (first or next rc)"
  echo -e "> create-prerelease -v 0.28.0-beta.2"
  echo -e "> create-prerelease -v 0.28.0-rc.1"
  echo ""
  exit 1 # Exit script after printing help
}

# messages
PREFIX="[create]"
RESET_COLOR="\033[0m"
# print error message (red)
ERROR_COLOR="\033[1;91m"
error() {
  echo -e $ERROR_COLOR$PREFIX' '$1$RESET_COLOR
}
# print info message (blue)
INFO_COLOR="\033[1;94m"
info() {
  echo -e $INFO_COLOR$PREFIX' '$1$RESET_COLOR
}

# script step
step=1
# release candidate flag
rc=false

# input options
while getopts "v:cs:h" opt
do
   case "$opt" in
      v ) version="$OPTARG" ;;
      c ) rc=true ;;
      s ) step="$OPTARG" ;;
      h ) usage ;;
      ? ) usage ;; # Print usage in case parameter is non-existent
   esac
done

if [[ ! "$step" =~ ^[1-5]$ ]]
then
   error "Bad step: '$step'";
   usage
fi

# run from the root of the repository
cd "$(git rev-parse --show-toplevel)"

# default version from package.json
if [ -z "$version" ]
then
  if [ $step -eq 1 ]
  then
    if [ "$rc" = true ]
    then
      version=$(node resources/scripts/update-version.js rc --dry-run)
    else
      version=$(node resources/scripts/update-version.js pre --dry-run)
    fi
  else
    version=$(node resources/scripts/update-version.js current --dry-run)
  fi
fi

# check version format and get the pre-release type
if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+-(beta|rc)\.[0-9]+$ ]]
then
   error "Bad pre-release version format: '$version'";
   usage
fi
preType="${BASH_REMATCH[1]}"
if [ "$preType" = "rc" ]
then
  preName="release candidate"
  commitPrefix="Release candidate"
else
  preName="beta"
  commitPrefix="Beta"
fi

info "Creating $preName for '$version'..."

###################
if [ $step -eq 1 ]
then
  info "(1/5) update version number in files"

  node resources/scripts/update-version.js $version

  ((step++))
fi

###################
if [ $step -eq 2 ]
then
  info "(2/5) update changelog"

  # add the milestone closed issues, replacing the previous pre-release ones
  node resources/scripts/changelog.js $version --update

  ((step++))
fi

###################
if [ $step -eq 3 ]
then
  info "(3/5) create build"

  rm -rf dist
  yarn run build-all

  ((step++))
fi

###################
if [ $step -eq 4 ]
then
  info "(4/5) commit & tag"

  git commit -a -m "${commitPrefix} v${version}"
  git tag v$version

  ((step++))
fi

###################
if [ $step -eq 5 ]
then
  info "(5/5) push"

  git push origin develop v$version

  ((step++))
fi

###################
info "Done creating $preName! Publish it with 'npm publish --tag $preType'"
