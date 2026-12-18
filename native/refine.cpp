#include "../packages/dag-v30-residual-closure/discovery/opt29/common.hpp"
#include "refinement.hpp"
#include <charconv>

static int number(const char* arg,int low,int high){
    std::string_view text(arg);
    int value=0;
    auto [end,error]=std::from_chars(text.begin(),text.end(),value);
    require(error==std::errc{} && end==text.end() && value>=low && value<=high,"argument out of range");
    return value;
}
int main(int argc,char** argv)try{
    require(argc==4,"usage: refine EXPONENT DEPTH CATALOGUE");
    int k=number(argv[1],1,175),depth=number(argv[2],0,20);
    int budget=2*k-1,horizon=0;
    std::ifstream header(argv[3],std::ios::binary);
    std::string tag;
    require(bool(header>>tag>>horizon) && tag=="IC18" &&
            horizon>=std::max(4,budget) && horizon<=350,"insufficient or invalid catalogue");
    Z target=power(2,k);
    Tables db(horizon,200000,argv[3]);
    RootRefinement refine(db,target);
    auto ids=refine.candidates(target,budget,depth);
    std::cout<<"{\"k\":"<<k<<",\"budget\":"<<budget<<",\"depth\":"<<depth<<",\"survivors\":[";
    for(size_t i=0;i<ids.size();++i){
        if(i)std::cout<<',';
        std::cout<<ids[i];
    }
    std::cout<<"],\"failed_factor_lists\":"<<refine.incomplete_lists()<<"}\n";
    return !std::cout;
}catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}
