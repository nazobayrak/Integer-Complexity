// Port of IC-141-additive-only-consolidation/check_reduction.py.
#include <iostream>
#include <boost/property_tree/json_parser.hpp>
#include <filesystem>
#include <gmpxx.h>
#include <set>
#include <vector>
using boost::property_tree::ptree;
namespace fs=std::filesystem;
using Z=mpz_class;
static void check(bool value){if(!value)throw std::runtime_error("invalid frontier evidence");}
static ptree json(const fs::path& file){ptree p;read_json(file.string(),p);return p;}
static ptree parse(const std::string& s){std::istringstream in(s);ptree p;read_json(in,p);return p;}
int main(int argc,char** argv)try{
    check(argc==2);
    fs::path root(argv[1]), dir=root/"IC-141-additive-only-consolidation";
    auto parents=json(dir/"results.json").get_child("obligations");
    std::ifstream merged(dir/"additive-results.jsonl");
    Z N=(((Z(1)<<141)-1)/7-1)/72-2;
    int factors[]={3,7,21,1733,12131},caps[]={256,253,250,236,230},cost[]={0,1,2,3,4,5,5};
    int index=0;
    std::string line;
    for(auto& item:parents){
        check(index<5&&bool(std::getline(merged,line)));
        auto row=parse(line);
        int d=factors[index],cap=caps[index++];
        for(auto* obj:{&item.second,&row})
            check(obj->get<int>("factor")==d&&obj->get<int>("cap")==cap&&Z(obj->get<std::string>("target"))*d==N);
        auto& pairs=row.get_child("merged");
        check(!pairs.empty());
        bool first=true;
        for(auto& pair:pairs){
            check(pair.second.size()==2);
            int j=pair.second.front().second.get_value<int>();
            check(j>=1&&j<=6&&(!first||j==1)&&cost[j]==1+cost[j-1]);
            check(cost[j]+pair.second.back().second.get_value<int>()==cap);
            first=false;
        }
    }
    check(index==5&&!std::getline(merged,line));
    dir=root/"IC-141-factor21-d2-plus1-forty-roots";
    std::ifstream log(dir/"checked.log");check(bool(std::getline(log,line)));
    auto head=parse(line);
    Z u(head.get<std::string>("remaining"));
    check(head.get<int>("remainingTrial")==246&&N/21-1==2*(1+u));
    std::ifstream rows(dir/"latest.tsv");
    std::set<Z> ds;
    while(std::getline(rows,line)){
        std::istringstream in(line);Z d;int lo,hi;
        check(bool(in>>d>>lo>>hi)&&d>=2&&d*d<=u&&u%d==0&&lo>=1&&lo<=hi&&hi<246);
        in>>std::ws;check(in.eof()&&ds.insert(d).second);
    }
    check(ds.size()==40);
    Z max_pair=0,largest=*ds.rbegin();int count=0;
    for(auto a=ds.begin();a!=ds.end();++a)for(auto b=a;b!=ds.end();++b){
        Z pair=(*a)*(*b);
        if(u%pair==0){++count;max_pair=std::max(max_pair,pair);}
    }
    check(count==581&&largest==Z("1489471041525416")&&max_pair==Z("4015613927952521536"));
    check(largest*max_pair<u&&u<=largest*largest*largest);
    std::cout<<"U="<<u<<", D="<<largest<<", M="<<max_pair<<", "<<count<<" compatible divisor pairs\n";
}catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}
